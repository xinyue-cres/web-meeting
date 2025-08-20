import { getOwnerKeyService } from "@/api/key";
import { sm2, sm3, sm4 } from "sm-crypto-v2";
import { Buffer } from "buffer";
interface IMsgHeaders {
  userId: string;
  key: string;
}
(window as any).sm2 = sm2;
(window as any).sm3 = sm3;
(window as any).sm4 = sm4;
// ArrayBuffer转16进制串
export const ab2hexStr = (buffer) => {
  let hexArr = Array.prototype.map.call(new Uint8Array(buffer), function (bit) {
    return ("00" + bit.toString(16)).slice(-2);
  });
  return hexArr.join("");
};

// 字符串转为ArrayBuffer
export function hexStr2ab(str) {
  let buf = new ArrayBuffer(str.length / 2); // buff数组
  let bufView = new Uint8Array(buf); // 一个8位无符号整型数组
  for (let i = 0, strLen = str.length; i < strLen; i++) {
    bufView[i] = parseInt(str.slice(i * 2, i * 2 + 2), 16);
  }
  return buf;
}

const generateHash = (password: string) => {
  return sm3(password);
};

// 保证每次生成的口令密钥是一致的
const generateWatchwordKey = async (password: string) => {
  const enc = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    "PBKDF2",
    false,
    ["deriveBits", "deriveKey"]
  );
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await window.crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: new Uint8Array(16),
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"]
  );
  return key;
};

// 生成64位私钥和66位公钥(16进制)
const generateKeyPair = () => {
  const { publicKey, privateKey } = sm2.generateKeyPairHex();
  return {
    publicKey: sm2.compressPublicKeyHex(publicKey),
    privateKey,
  };
};

// plainText -> Uint8Array decryptedKey -> ArrayBuffer
const wrapKey = async (
  plainText: BufferSource,
  key: CryptoKey,
  iv?: Uint8Array
) => {
  if (!iv) {
    iv = crypto.getRandomValues(new Uint8Array(16));
  }
  const encryptedKey = await window.crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv,
    },
    key,
    plainText
  );
  const decryptedKey = await window.crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv,
    },
    key,
    encryptedKey
  );
  //   console.log(
  //     plainText,
  //     decryptedKey,
  //     plainText === decryptedKey,
  //     ab2hexStr(plainText) === ab2hexStr(decryptedKey)
  //   );
  return {
    encryptedKey,
    iv,
  };
};

const unwrapKey = async (
  cipherText: BufferSource,
  key: CryptoKey,
  iv: BufferSource
) => {
  const decryptedKey = await window.crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv,
    },
    key,
    cipherText
  );
  return decryptedKey;
};

const encryptData = (msg, key, isSym: boolean, isFile: boolean = false) => {
  try {
    if (isSym) { //是否要采用对称加密
      if (isFile) { //是否为文件
        return sm4.encrypt(msg, key, { output: "array" });
      }
      return sm4.encrypt(msg, key);
    }
    return sm2.doEncrypt(msg, key, 1);
  } catch (e) {
    console.error(e);
  }
};
const decryptData = (msg, key, isSym: boolean, isFile: boolean = false) => {
  if (typeof key !== "string") {
    key = ab2hexStr(key);
  }
  try {
    if (isSym) {
      if (isFile) {
        return sm4.decrypt(msg, key, { output: "array" });
      }
      return sm4.decrypt(msg, key);
    }
    if (isFile) {
      return sm2.doDecrypt(msg, key, 1, { output: "array" });
    }
    return sm2.doDecrypt(msg, key, 1);
  } catch (e) {
    console.log(e);
    return "******该消息解密失败******";
  }
};

// 管理员注册
export const prepareRegister = async (username: string, password: string) => {
  // 基于密码生成口令密钥
  const watchwordKey = await generateWatchwordKey(password);
  const watchwordKeyStr = ab2hexStr(
    await crypto.subtle.exportKey("raw", watchwordKey)
  );
  // try {
  //   const watchwordKey1 = await crypto.subtle.importKey(
  //     "raw",
  //     hexStr2ab(watchwordKeyStr),
  //     { name: "AES-GCM", length: 256 },
  //     true,
  //     ["encrypt", "decrypt"]
  //   );
  //   const watchwordKeyStr1 = ab2hexStr(
  //     await crypto.subtle.exportKey("raw", watchwordKey1)
  //   );
  //   console.log("==watchwordKey1==", watchwordKey1);
  //   console.log("==watchwordKey1Str==", watchwordKeyStr1);
  // } catch (e) {
  //   console.log(e);
  // }

  // 生成主密钥并用口令密钥加密
  const masterKey = crypto.getRandomValues(new Uint8Array(16));
  const { encryptedKey, iv } = await wrapKey(masterKey, watchwordKey);
  // 32字节主密钥密文 + 16字节iv
  const mkArrayBuffer = new Uint8Array(48);
  mkArrayBuffer.set(iv);
  mkArrayBuffer.set(new Uint8Array(encryptedKey), 16);
  const masterKeyStr = ab2hexStr(mkArrayBuffer);
  // 哈希处理密码
  const hashedPassword = generateHash(password);
  // 生成公私钥对 并将私钥用口令密钥加密
  const { publicKey, privateKey } = generateKeyPair();
  const { encryptedKey: prikey, iv: iv1 } = await wrapKey(
    hexStr2ab(privateKey),
    watchwordKey,
    iv // 和主密钥公用一个iv
  );
  
  const privateKeyStr = ab2hexStr(prikey);
  return {
    password: hashedPassword,
    masterKey: masterKeyStr,
    privateKey: privateKeyStr,
    publicKey,
  };
};

// 用户登录后生成口令密钥，并解密主密钥和私钥
export const loginInitKey = async (username: string, password: string) => {
  const watchwordKey = await generateWatchwordKey(password);
  const watchwordKeyStr = ab2hexStr(
    await crypto.subtle.exportKey("raw", watchwordKey)
  );
  console.log("watchwordKey", watchwordKeyStr);
  localStorage.setItem("watchwordKey", watchwordKeyStr);// 获取自身密钥信息
  
  const {
    masterKey: mk,
    privateKey: prik,
    publicKey,
  } = await getOwnerKeyService();// 获取解密主密钥和私钥 mk为ArrayBuffer
  
  try {
    const iv = hexStr2ab(mk.slice(0, 16 * 2));
    const masterKeyStr = mk.slice(32);
    const masterKey = await unwrapKey(
      hexStr2ab(masterKeyStr),
      watchwordKey,
      iv
    );
    const privateKey = await unwrapKey(hexStr2ab(prik), watchwordKey, iv);
    localStorage.setItem("masterKey", ab2hexStr(masterKey));
    localStorage.setItem("privateKey", ab2hexStr(privateKey));
    localStorage.setItem("publicKey", publicKey);
  } catch (e) {
    console.log(e);
  }
  // // 导入密钥
  // const watchwordKeyStr = localStorage.getItem("watchwordKey");
  // const watchwordKey = await crypto.subtle.importKey(
  //   "raw",
  //   hexStr2ab(watchwordKeyStr),
  //   { name: "AES-GCM", length: 256 },
  //   true,
  //   ["encrypt", "decrypt"]
  // );
};

const getPublicKeyByUserId = (userId: string) => {
  const publicKeys = JSON.parse(localStorage.getItem("publicKeys") || "") || [];
  const publicInfo = publicKeys.find((item) => item.userId === userId);
  if (publicInfo) return publicInfo.publicKey;
  return "";
};

// 生成一系列消息头 用于发送方和接收方加解密
export const prepareMessage = (
  msg: any,
  fromId: string,
  toIds: string[],
  isFile: boolean = false
) => {
  // A产生消息密钥
  const msgKey = crypto.getRandomValues(new Uint8Array(16));
  // 主密钥加密文件密钥
  const masterKey = localStorage.getItem("masterKey");
  const encryptedMsg = encryptData(msg, msgKey, true, isFile);//消息本身使用sm4对称加密
  console.log("msg + normal_encryptedMsg", msg, encryptedMsg);
  // 注意需要将msgKey转为16进制字符串 否则加密结果会出错
  const enc_msgKey = encryptData(ab2hexStr(msgKey), masterKey, true);
  // 发送方主密钥加密消息密钥 + 接收方公钥加密消息密钥
  const msgHeaders = [
    {
      userId: fromId,
      key: enc_msgKey,
    },
  ];
  toIds.forEach((item) => {
    const publicKey = getPublicKeyByUserId(item);
    msgHeaders.push({
      userId: item,
      key: encryptData(ab2hexStr(msgKey), publicKey, false),
    });
  });
  return [encryptedMsg, msgHeaders];
};

export const prepareLargeFile = (
  chunkList: any[],
  fromId: string,
  toIds: string[]
) => {
  // A产生消息密钥
  const msgKey = crypto.getRandomValues(new Uint8Array(16));
  // 主密钥加密文件密钥
  const masterKey = localStorage.getItem("masterKey");
  const enc_msgKey = encryptData(ab2hexStr(msgKey), masterKey, true);
  const encryptedList: any[] = [];
  const msgHeaders = [
    {
      userId: fromId,
      key: enc_msgKey,
    },
  ];

  chunkList.forEach((item) => {
    const encryptedMsg = encryptData(
      new Uint8Array(item.chunk),
      msgKey,
      true,
      true
    );// 发送方主密钥加密消息密钥
    encryptedList.push(encryptedMsg);
  });
  
  toIds.forEach((item) => {
    const publicKey = getPublicKeyByUserId(item);
    msgHeaders.push({
      userId: item,
      key: encryptData(ab2hexStr(msgKey), publicKey, false),
    });// 接收方公钥加密消息密钥
  });
  return [encryptedList, msgHeaders];
};

// 解密消息
export const decryptMessage = (
  msg: any,
  msgHeaders: IMsgHeaders[],
  fromId: string,
  toId: string,
  isSender: boolean,
  isFile: boolean = false
) => {
  let msgHeader;
  if (isSender) {
    msgHeader = msgHeaders?.find((item) => item.userId === fromId);
  } else {
    msgHeader = msgHeaders?.find((item) => item.userId === toId);
  }

  if (msgHeader) {
    const key = msgHeader.key;
    let msgKey;
    if (isSender) {
      // 使用主密钥解密得到消息密钥
      const masterKey = localStorage.getItem("masterKey");
      msgKey = decryptData(key, masterKey, true, isFile);
    } else {
      // 使用私钥解密得到消息密钥
      const priKey = localStorage.getItem("privateKey") || "";
      msgKey = decryptData(key, priKey, false, isFile);
    }
    return decryptData(msg, msgKey, true, isFile);
  }
  return "";
};

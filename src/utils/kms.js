// import { sm2, sm4 } from "sm-crypto-v2";
// import { Buffer } from "buffer";
// import Crypto from "./crypto";

// const crypto = new Crypto();
// let publicKey, privateKey;
// // 初始化公私钥
// const initKey = () => {
//   const { publicKey: pbk, privateKey: prk } = sm2.generateKeyPairHex();
//   (publicKey = pbk), (privateKey = prk);
//   return {
//     publicKey,
//     privateKey,
//   };
// };

// // 数据加密
// export const prepareMsg = async () => {
//   const text = "你好啊";
//   const id = localStorage.getItem("userId");
//   const token = localStorage.getItem("token");

//   const sessionKey = await crypto.createSecretKey();
//   const signingKey = await crypto.createSigningKey();
//   console.log(sessionKey, signingKey);
//   const iv = await window.crypto.getRandomValues(new Uint8Array(16));
//   const jsonToSend = {
//     senderInfo: {
//       id,
//       token,
//     },
//     text: encodeURI(text),
//   };
//   console.log(jsonToSend);
//   const payloadBuffer = crypto.convertStringToArrayBufferView(
//     JSON.stringify(jsonToSend)
//   );
//   const encryptedPayload = await crypto.encryptMessage(
//     payloadBuffer,
//     sessionKey,
//     iv
//   );
//   const payloadString = await crypto.convertArrayBufferViewToString(
//     new Uint8Array(encryptedPayload)
//   );
//   const signature = await crypto.signMessage(encryptedPayload, signingKey);
//   const publicKey = await crypto.createSecretKey();
//   const enc = await Promise.all([
//     crypto.wrapKey(sessionKey, publicKey),
//     crypto.wrapKey(signingKey, publicKey),
//   ]);
//   console.log("enc", enc);
//   const encryptedKeys = {
//     sessionKey: enc[0],
//     signingKey: enc[1],
//   };
//   const ivString = await crypto.convertArrayBufferViewToString(
//     new Uint8Array(iv)
//   );
//   const signatureString = await crypto.convertArrayBufferViewToString(
//     new Uint8Array(signature)
//   );
//   const res = {
//     toSend: {
//       payload: payloadString,
//       signature: signatureString,
//       iv: ivString,
//       keys: encryptedKeys,
//     },
//     original: jsonToSend,
//   };
//   console.log(res);
// };

// let keypair = sm2.generateKeyPairHex();

// publicKey = sm2.compressPublicKeyHex(keypair.publicKey); // 公钥
// privateKey = keypair.privateKey; // 私钥

// const verifyResult = sm2.verifyPublicKey(publicKey); // 验证公钥
// console.log("verifyResult", verifyResult);

// const cipherMode = 1; // 1 - C1C3C2，0 - C1C2C3，默认为1
// const msgString = "你好啊啊啊123";
// // const buf = new TextEncoder().encode(msgString);
// // const buf = Buffer.from(msgString, "utf-8");
// // const arr = new Uint8Array(buf);
// let encryptData = sm2.doEncrypt(msgString, publicKey, cipherMode); // 加密结果
// let decryptData = sm2.doDecrypt(encryptData, privateKey, cipherMode); // 解密结果
// console.log(encryptData, decryptData);

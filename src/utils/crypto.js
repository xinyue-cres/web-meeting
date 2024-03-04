// import { enableSM } from "@/config";
// import { sm2, sm3, sm4 } from "sm-crypto";
// // 加密工具类
// export default class Crypto {
//   constructor() {
//     this._crypto = window.crypto || false;

//     if (!this._crypto || (!this._crypto.subtle && !this._crypto.webkitSubtle)) {
//       return false;
//     }
//   }

//   get crypto() {
//     return this._crypto;
//   }

//   convertStringToArrayBufferView(str) {
//     const bytes = new Uint8Array(str.length);
//     for (let i = 0; i < str.length; i++) {
//       bytes[i] = str.charCodeAt(i);
//     }

//     return bytes;
//   }

//   convertArrayBufferViewToString(buffer) {
//     let str = "";
//     for (let i = 0; i < buffer.byteLength; i++) {
//       str += String.fromCharCode(buffer[i]);
//     }

//     return str;
//   }

//   createEncryptDecryptKeys() {
//     const encryptDecryptKeys = this.crypto.subtle.generateKey(
//       {
//         name: "RSA-OAEP",
//         modulusLength: 2048, // can be 1024, 2048, or 4096
//         publicExponent: new Uint8Array([0x01, 0x00, 0x01]),
//         hash: { name: "SHA-1" },
//       },
//       true, // whether the key is extractable (i.e. can be used in exportKey)
//       ["encrypt", "decrypt", "wrapKey", "unwrapKey"] // must be ['encrypt', 'decrypt'] or ['wrapKey', 'unwrapKey']
//     );
//     console.log("encryptDecryptKeys", encryptDecryptKeys);
//     return encryptDecryptKeys;
//   }

//   createSecretKey() {
//     let secretKey = "";
//     if (enableSM) {
//       //  可以为 16 进制串或字节数组，要求为 128 比特
//       const prepare = this.crypto.getRandomValues(new Uint8Array(16));
//       for (let k of prepare) {
//         secretKey += k.toString(16).padStart(2, 0);
//       }
//     } else {
//       secretKey = this.crypto.subtle.generateKey(
//         {
//           name: "AES-CBC",
//           length: 256, // can be  128, 192, or 256
//         },
//         true, // whether the key is extractable (i.e. can be used in exportKey)
//         ["encrypt", "decrypt"] // can be 'encrypt', 'decrypt', 'wrapKey', or 'unwrapKey'
//       );
//     }
//     return secretKey;
//   }

//   createSigningKey() {
//     let signingKey = "";
//     if (enableSM) {
//       //  可以为 16 进制串或字节数组，要求为 128 比特
//       const prepare = this.crypto.getRandomValues(new Uint8Array(16));
//       for (let k of prepare) {
//         signingKey += k.toString(16).padStart(2, 0);
//       }
//     } else {
//       signingKey = this.crypto.subtle.generateKey(
//         {
//           name: "HMAC",
//           hash: { name: "SHA-256" },
//         },
//         true, // whether the key is extractable (i.e. can be used in exportKey)
//         ["sign", "verify"] // can be 'encrypt', 'decrypt', 'wrapKey', or 'unwrapKey'
//       );
//     }
//     return signingKey;
//   }

//   encryptMessage(data, secretKey, iv) {
//     let encryptedMsg;
//     if (enableSM) {
//       encryptedMsg = sm4.encrypt(data, secretKey, {
//         mode: "cbc",
//         iv,
//         output: "array",
//       }); // 加密，cbc 模式
//     } else {
//       encryptedMsg = this.crypto.subtle.encrypt(
//         {
//           name: "AES-CBC",
//           // Don't re-use initialization vectors!
//           // Always generate a new iv every time your encrypt!
//           iv,
//         },
//         secretKey, // from generateKey or importKey above
//         data // ArrayBuffer of data you want to encrypt
//       );
//     }
//     return encryptedMsg;
//   }

//   decryptMessage(data, secretKey, iv) {
//     let decryptedMsg;
//     if (enableSM) {
//       decryptedMsg = sm4.decrypt(data, secretKey, { mode: "cbc", iv }); // 加密，cbc 模式
//     } else {
//       decryptedMsg = this.crypto.subtle.decrypt(
//         {
//           name: "AES-CBC",
//           iv, // The initialization vector you used to encrypt
//         },
//         secretKey, // from generateKey or importKey above
//         data // ArrayBuffer of the data
//       );
//     }
//     return decryptedMsg;
//   }

//   importEncryptDecryptKey(jwkData, format = "jwk", ops) {
//     const hashObj = {
//       name: "RSA-OAEP",
//       hash: { name: "SHA-1" },
//     };
//     const importedKey = this.crypto.subtle.importKey(
//       format, // can be 'jwk' (public or private), 'spki' (public only), or 'pkcs8' (private only)
//       jwkData,
//       hashObj,
//       true, // whether the key is extractable (i.e. can be used in exportKey)
//       ops || ["encrypt", "wrapKey"] // 'encrypt' or 'wrapKey' for public key import or
//       // 'decrypt' or 'unwrapKey' for private key imports
//     );
//     console.log("importedKey", importedKey);
//     return importedKey;
//   }

//   exportKey(key, format) {
//     const exportedKey = this.crypto.subtle.exportKey(
//       format || "jwk", // can be 'jwk' (public or private), 'spki' (public only), or 'pkcs8' (private only)
//       key // can be a publicKey or privateKey, as long as extractable was true
//     );
//     console.log("exportedKey", exportedKey);
//     return exportedKey;
//   }

//   signMessage(data, keyToSignWith) {
//     let signedMsg;
//     console.log("data,keyToSignWith", data, keyToSignWith);
//     if (enableSM) {
//       const sig = sm2.doSignature(data, keyToSignWith, {
//         hash: true,
//       });
//       console.log("sig", sig);
//     } else {
//       signedMsg = this.crypto.subtle.sign(
//         {
//           name: "HMAC",
//           hash: { name: "SHA-256" },
//         },
//         keyToSignWith, // from generateKey or importKey above
//         data // ArrayBuffer of data you want to sign
//       );
//     }
//     return signedMsg;
//   }

//   verifyPayload(signature, data, keyToVerifyWith) {
//     // Will verify with sender's public key
//     let verifiedPayload;
//     if (enableSM) {
//       verifiedPayload = sm2.doVerifySignature(
//         data,
//         signature,
//         keyToVerifyWith,
//         {
//           hash: true,
//         }
//       );
//     } else {
//       verifiedPayload = this.crypto.subtle.verify(
//         {
//           name: "HMAC",
//           hash: { name: "SHA-256" },
//         },
//         keyToVerifyWith, // from generateKey or importKey above
//         signature, // ArrayBuffer of the signature
//         data // ArrayBuffer of the data
//       );
//     }
//     return verifiedPayload;
//   }

//   // 使用接收方公钥加密回话密钥和签名密钥
//   wrapKey(keyToWrap, keyToWrapWith, format = "jwk") {
//     let wrappedKey;
//     console.log("keyToWrap,keyToWrapWith", keyToWrap, keyToWrapWith);
//     if (enableSM) {
//       wrappedKey = sm2.doDecrypt(keyToWrap, keyToWrapWith);
//       console.log("wrappedKey", wrappedKey);
//     } else {
//       wrappedKey = this.crypto.subtle.wrapKey(
//         format,
//         keyToWrap,
//         keyToWrapWith,
//         {
//           name: "RSA-OAEP",
//           hash: { name: "SHA-1" },
//         }
//       );
//     }
//     return wrappedKey;
//   }

//   unwrapKey(
//     format = "jwk",
//     wrappedKey,
//     unwrappingKey,
//     unwrapAlgo,
//     unwrappedKeyAlgo, // AES-CBC for session, HMAC for signing
//     extractable = true,
//     keyUsages // verify for signing // decrypt for session
//   ) {
//     let unwrappedKey;
//     if (enableSM) {
//       unwrapAlgo = sm2.doDecrypt(wrappedKey, unwrappingKey);
//     } else {
//       unwrappedKey = this.crypto.subtle.unwrapKey(
//         format,
//         wrappedKey,
//         unwrappingKey,
//         unwrapAlgo,
//         unwrappedKeyAlgo,
//         extractable,
//         keyUsages
//       );
//     }
//     return unwrappedKey;
//   }
// }

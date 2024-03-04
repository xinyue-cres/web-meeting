import React, { useEffect, useState } from "react";
import axios from "axios";
import { sm4, sm2 } from "sm-crypto-v2";
import { Image } from "antd";

const ImageDecryptor = ({ url, msgHeaders, fromId, toId, isSender }) => {
  const [decryptedData, setDecryptedData] = useState<any>(null);

  const deFile = (msg, msgHeaders, fromId, toId, isSender) => {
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
        const masterKey = localStorage.getItem("masterKey") || "";
        msgKey = sm4.decrypt(key, masterKey);
      } else {
        // 使用私钥解密得到消息密钥
        const priKey = localStorage.getItem("privateKey") || "";
        msgKey = sm2.doDecrypt(key, priKey, 1);
      }
      return sm4.decrypt(msg, msgKey, { output: "array" });
    }
    return "";
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(url, { responseType: "arraybuffer" });
        const data = new Uint8Array(response.data);
        // 在这里对data进行解密操作
        const decryptedData = deFile(data, msgHeaders, fromId, toId, isSender);
        setDecryptedData(decryptedData);
      } catch (e) {
        console.error(e);
      }
    };
    fetchData();
  }, [url]);

  // 将解密后的数据转换为Blob对象
  const blob = new Blob([decryptedData], { type: "image/jpeg" });

  // 创建一个图片元素
  const imgElement = (
    <Image
      src={URL.createObjectURL(blob)}
      width={200}
      height={200}
      style={{ borderRadius: "8px" }}
      alt="图片解密失败"
    />
  );

  return <div>{imgElement}</div>;
};

export default ImageDecryptor;

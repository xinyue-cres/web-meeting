import React, { useEffect, useState } from "react";
import axios from "axios";
import { sm4, sm2 } from "sm-crypto-v2";
import styles from "./index.module.scss";
import { fileImgMap } from "@/assets/img/file";
import { CloudUploadOutlined } from "@ant-design/icons";
import { Image, Typography, message } from "antd";
const { Text } = Typography;
//  计算文件大小
const calculateFileSize = (size: number) => {
  const B = 1024;
  const KB = Math.pow(1024, 2);
  const MB = Math.pow(1024, 3);
  const GB = Math.pow(1024, 4);
  if (!size) {
    return "大小未知";
  } else if (size < B) {
    return size + " B";
  } else if (size < KB) {
    return (size / B).toFixed(0) + " KB";
  } else if (size < MB) {
    return (size / KB).toFixed(1) + " MB";
  } else if (size < GB) {
    return (size / MB).toFixed(2) + " GB";
  } else {
    return (size / GB).toFixed(3) + " TB";
  }
};
const FileDecryptor = ({ fileData, msgHeaders, fromId, toId, isSender }) => {
  const [isUploading, setIsUploading] = useState(false);
  const {
    fileUrl: url,
    fileName,
    fileSize,
    fileExtension,
    filePercent,
  } = fileData;
  console.log("filePercent", filePercent);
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
    let flag;
    if (filePercent === undefined || filePercent === 100) flag = false;
    if (filePercent === 0) flag = true;
    setIsUploading(flag);
  }, [filePercent]);

  const getFileIcon = (fileExt: string) => {
    return fileImgMap[fileExt] || fileImgMap["unknown"];
  };
  const handleDownloadFile = async () => {
    try {
      const response = await axios.get(url, { responseType: "arraybuffer" });
      const data = new Uint8Array(response.data);
      // 对data进行解密操作
      const decryptedData = deFile(data, msgHeaders, fromId, toId, isSender);
      // 将解密后的数据转换为Blob对象
      const blob = new Blob([decryptedData]);
      const href = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = fileName;
      link.href = href;
      link.click();
      link.remove();
      URL.revokeObjectURL(href); // 释放内存
    } catch (e) {
      message.error("当前文件解密失败");
    }
  };

  // 创建文件元素
  const fileElement = (
    <div
      className={`${styles["file-decryptor"]} ${
        isUploading ? "" : styles.uploaded
      }`}
      onClick={handleDownloadFile}
    >
      <div className={styles.left}>
        <div className={styles.name}>{fileName}</div>
        <div className={styles.size}>
          <span style={{ fontSize: "12px" }}>
            {calculateFileSize(fileSize)}
          </span>
          {!isUploading ? (
            <Text
              type="success"
              style={{ fontSize: "12px", marginLeft: "5px" }}
            >
              上传成功
            </Text>
          ) : (
            <Text
              type="warning"
              style={{ fontSize: "12px", marginLeft: "5px" }}
            >
              上传中
            </Text>
          )}
        </div>
      </div>
      <div className={styles.right}>
        <img src={getFileIcon(fileExtension)} width={"100%"} height={"100%"} />
        {isUploading && (
          <div
            className={`${styles.mask} ${isUploading ? "" : styles.uploaded}`}
          >
            <CloudUploadOutlined />
          </div>
        )}
      </div>
    </div>
  );

  return fileElement;
};

export default FileDecryptor;

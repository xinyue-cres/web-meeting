import { MAX_UPLOAD_FILE_SIZE, VALID_FILE_TYPES } from "@/constants";
import { FileAddOutlined } from "@ant-design/icons";
import { Upload, UploadProps, message } from "antd";
import { FC, useState } from "react";
import { useSelector } from "react-redux";
import { sm4 } from "sm-crypto-v2";

import { getObjectUrl, encodeFile } from "@/utils/file";
import { sendPrivateMsgSocket } from "@/utils/socket";
import { sendLargeFile, sendMsg, getFileType } from "@/utils/transfer";
import { MSG_TYPE } from "@/constants";
import { prepareMessage } from "@/utils/keyManage";

interface IFileInfo {
  fileName: string;
  downloadUrl: string;
}

export const FileUpload: FC = () => {
  const currentChatInfo = useSelector(
    (state: any) => state.message.currentChatInfo
  );
  const uploadProps: UploadProps = {
    name: "file",
    showUploadList: false,
    beforeUpload: async (file) => {
      if (file) {
        // jpg -> image/jpeg
        const { size: fileSize, type: fileType, name: fileName } = file;
        const fileNameSplit = file.name.split(".");
        const fileExtension =
          file.name && fileNameSplit![fileNameSplit.length - 1]!.toLowerCase();
        // 1. 判断文件扩展名是否允许上传
        if (!VALID_FILE_TYPES.includes(fileExtension)) {
          message.error("当前文件类型不支持上传");
          return false;
        }
        // 2. 根据文件大小和文件扩展名决定文件类型
        const msgType = getFileType(fileSize, fileExtension);
        // 3. 读取字节数组, 准备加密
        const reader = new FileReader();
        reader.onload = async function (e) {
          const bytes = new Uint8Array(e.target?.result as ArrayBuffer);
          let fileData;
          // 2. 判断文件大小 大于10M分片上传
          console.log(fileSize, MAX_UPLOAD_FILE_SIZE);
          if (fileSize > MAX_UPLOAD_FILE_SIZE) {
            // fileData = {
            //   file,
            //   fileName,
            //   fileType,
            //   fileExtension,
            //   fileSize,
            //   // encodedFile: await encodeFile(file),
            // };
            // sendLargeFile(
            //   [currentChatInfo.senderInfo.userId],
            //   fileData,
            //   msgType,
            //   0
            // );
            message.warning("上传文件大小不能超过100M");
          } else {
            fileData = {
              file: bytes,
              fileName,
              fileType,
              fileExtension,
              fileSize,
              // encodedFile: await encodeFile(file),
            };
            sendMsg([currentChatInfo.senderInfo.userId], fileData, msgType, 0);
          }
        };
        reader.readAsArrayBuffer(file);
        return false;
      }
    },
  };

  return (
    <Upload {...uploadProps}>
      <FileAddOutlined
        style={{
          fontSize: "18px",
          color: "#747474",
        }}
      />
    </Upload>
  );
};

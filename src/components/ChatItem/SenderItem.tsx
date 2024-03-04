import React, { useState, type FC } from "react";
import { Avatar, Image } from "antd";
import { UserOutlined } from "@ant-design/icons";
import styles from "./ChatItem.module.scss";
import { getObjectUrl } from "@/utils/file";
import ImageDecryptor from "./ImageDecryptor";
import FileDecryptor from "./FileDecryptor";
import AudioDecryptor from "./AudioDecryptor";
// 本人聊天框
interface IProps {
  chatInfo: {
    name: string;
    msgType: number;
    chatType?: number;
    avatarUrl: string;
    createTime: string;
    content: string;
    msgHeaders?: Object[];
    fromId?: string;
    toId?: string;
  };
}

const SenderItem: FC<IProps> = (props) => {
  const { chatInfo } = props;
  const { toId, fromId, msgHeaders } = chatInfo;
  const handleDownload = () => {
    const x = new window.XMLHttpRequest();
    const fileData = JSON.parse(chatInfo?.content);
    x.open("GET", fileData.fileUrl, true);
    x.responseType = "blob";
    x.onload = () => {
      const url = window.URL.createObjectURL(x.response);
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.download = fileData.fileName;
      a.style.display = "none";
      document.body.append(a);
      a.click();
    };
    x.send();
  };
  /**
   * 根据消息类型区分渲染内容
   * 0-文本 1-图片 2-文件 3-语音
   * @param msgType
   * @returns
   */
  const displayMsg = (msgType) => {
    let content;
    switch (msgType) {
      case 0:
        content = (
          <div className={styles["sender-message-container"]}>
            {chatInfo?.content}
          </div>
        );
        break;
      case 1:
        const imageData = JSON.parse(chatInfo?.content);
        content = (
          <ImageDecryptor
            url={imageData.fileUrl}
            msgHeaders={msgHeaders}
            fromId={fromId}
            toId={toId}
            isSender={true}
          />
        );
        break;
      case 2:
        const fileData = JSON.parse(chatInfo?.content);
        content = (
          <FileDecryptor
            fileData={fileData}
            msgHeaders={msgHeaders}
            fromId={fromId}
            toId={toId}
            isSender={true}
          />
        );
        break;
      case 3:
        const audioData = JSON.parse(chatInfo?.content);
        content = (
          <AudioDecryptor
            url={audioData.fileUrl}
            msgHeaders={msgHeaders}
            fromId={fromId}
            toId={toId}
            isSender={true}
          />
        );
        break;
    }
    return content;
  };
  return (
    <div className={styles["chat-item"]}>
      <div className={styles.sender}>
        <div>
          {chatInfo && chatInfo.chatType === 1 && (
            <div className={`${styles.name} ${styles.tr}`}>
              <span>{chatInfo.name}</span>
            </div>
          )}
          {/*展示信息*/}
          {/* <div className={styles["sender-message-container"]}> */}
          {chatInfo && displayMsg(chatInfo.msgType)}
          {/* </div> */}
        </div>
        <div className={styles.right}>
          {/* <Avatar size="large" src={chatInfo?.avatarUrl} /> */}
          <Avatar style={{ backgroundColor: "#87d068", fontSize: "1em" }}>
            {localStorage.getItem("username")?.slice(0, 2) || "S"}
          </Avatar>
        </div>
      </div>
    </div>
  );
};

export default SenderItem;

import React, { useState, type FC } from "react";
import { Avatar, Image } from "antd";
import { UserOutlined } from "@ant-design/icons";
import styles from "./ChatItem.module.scss";
import { getObjectUrl } from "@/utils/file";
import ImageDecryptor from "./ImageDecryptor";
import FileDecryptor from "./FileDecryptor";
import AudioDecryptor from "./AudioDecryptor";
// 他人聊天框

interface IProps {
  chatInfo: {
    name: string;
    msgType: number;
    chatType?: number;
    avatarUrl: string;
    createTime: string;
    content: string;
    fromId?: string;
    toId?: string;
    msgHeaders?: Object[];
  };
}

const ReceiverItem: FC<IProps> = (props) => {
  const { chatInfo } = props;
  const { toId, fromId, msgHeaders } = chatInfo;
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
          <div className={styles["receiver-message-container"]}>
            {chatInfo?.content}
          </div>
        );
        break;
        break;
      case 1:
        const imageData = JSON.parse(chatInfo?.content);
        content = (
          <ImageDecryptor
            url={imageData.fileUrl}
            msgHeaders={msgHeaders}
            fromId={fromId}
            toId={toId}
            isSender={false}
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
            isSender={false}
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
            isSender={false}
          />
        );
        break;
    }
    return content;
  };

  return (
    <div className={styles["chat-item"]}>
      <div className={styles.receiver}>
        <div className={styles.left}>
          {/* <Avatar size="large" src={chatInfo?.avatarUrl} /> */}
          <Avatar style={{ backgroundColor: "#fde3cf", color: "#f56a00", fontSize: "1em" }}>
            {chatInfo.name?.slice(0, 2) || "R"}
          </Avatar>
        </div>

        <div className={styles.right}>
          {chatInfo && chatInfo.chatType === 1 && (
            <div className={styles.name}>
              <span>{chatInfo.name}</span>
            </div>
          )}
          {/*展示信息*/}
          {chatInfo && displayMsg(chatInfo.msgType)}
          {/* <div className={styles["receiver-message-container"]}>
            {chatInfo && displayMsg(chatInfo.msgType)}
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default ReceiverItem;

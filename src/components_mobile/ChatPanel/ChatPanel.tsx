import React, { useState, type FC, useEffect, memo } from "react";
import { Empty, Button } from "antd";
import styles from "./ChatPanel.module.scss";
import ChatBox from "../ChatBox/ChatBox";
import { useSelector } from "react-redux";
import PrivatePanel from "./PrivatePanel";
import GroupPanel from "./GroupPanel";

const ChatPanel: FC = memo(() => {


  const [privateDetail, setPrivateDetail] = useState<any>({});
  const [groupDetail, setGroupDetail] = useState<any>({});
  const currentChatIndex = useSelector(
    (state: any) => state.setting.currentChatIndex
  );
  const currentChatInfo = useSelector(
    (state: any) => state.message.currentChatInfo
  );

//修改redux内部currentChatInfo的引用

  useEffect(() => {
    if (currentChatInfo?.senderInfo) {
      setPrivateDetail(currentChatInfo);
      setGroupDetail({});
    } else {
      setGroupDetail(currentChatInfo);
      setPrivateDetail({});
    }
  }, [currentChatInfo]);
  return (
    <div>
      {(currentChatIndex === 0 || JSON.stringify(currentChatInfo) === "{}") && (
        <div
          style={{
            display: "flex",
            height: "100vh",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={"开始聊天吧"}
          />
        </div>
      )}


      <div className={styles["chat-panel"]}>
        {JSON.stringify(privateDetail) !== "{}" && (
          <PrivatePanel privateDetail={privateDetail} />
        )}
        {JSON.stringify(groupDetail) !== "{}" && (
          <GroupPanel groupDetail={groupDetail} />
        )}
        
        {JSON.stringify(currentChatInfo) !== "{}" && (
          <div className={styles.bottom}>
            <ChatBox />
          </div>
        )}
      </div>
    </div>
  );
});

export default ChatPanel;

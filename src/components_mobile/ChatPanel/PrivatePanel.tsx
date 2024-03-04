import React, { useEffect, type FC, useRef } from "react";
import styles from "./ChatPanel.module.scss";
import { Button, Empty, Input, Tag } from "antd";
import ReceiverItem from "../ChatItem/ReceiverItem";
import SenderItem from "../ChatItem/SenderItem";
import { playSound } from "@/utils/sound";
import { useAppDispatch } from "@/store";
import { setShowChating } from "@/store/modules/setting";

interface IProps {
  privateDetail: any;
}

const PrivatePanel: FC<IProps> = (props) => {
  const dispatch = useAppDispatch();

  const { privateDetail } = props;
  const userId = localStorage.getItem("userId");
  const userAvatar = localStorage.getItem("avatar") || "";

  const messagesEndRef = useRef<any>(null);
  const contentRef = useRef<any>(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
    // contentRef.current.scrollTo(
    //   0,
    //   contentRef.current.scrollTop +
    //     messagesEndRef.current.getBoundingClientRect().top +
    //     100
    // );
  };

  // TODO 如何保证初始情况下不滚动
  useEffect(() => {
    console.log("privateDetail", privateDetail);
    setTimeout(scrollToBottom, 200);
  }, [privateDetail]);

  return (
    <>
      <div className={styles.header}>
        {privateDetail?.senderInfo?.realName}
        {privateDetail?.senderInfo?.loginState === 1 ? (
          <Tag color="green" style={{ marginLeft: "10px" }}>
            在线
          </Tag>
        ) : (
          <Tag color="gray" style={{ marginLeft: "10px" }}>
            离线
          </Tag>
        )}

        <div className={styles["ret-button"]}>
          <Button
            type="text"
            size="middle"
            onClick={() => {
              dispatch(setShowChating(false));
            }}
            >
            返回
          </Button>
        </div>
      </div>
      <div className={styles.content} ref={contentRef}>
        {privateDetail.currentChatList.map((item, index) => {
          const { toId, msgHeaders, fromId } = item;
          // 自己为接收者
          if (toId === userId) {
            return (
              <div className={styles.wrapper} key={index}>
                <div className={styles.left}>
                  <ReceiverItem
                    chatInfo={{
                      name: privateDetail?.senderInfo?.realName,
                      msgType: item.type,
                      chatType: 0,
                      avatarUrl: privateDetail?.senderInfo?.avatarUrl,
                      content: item.content,
                      createTime: item.createTime,
                      fromId,
                      toId,
                      msgHeaders,
                    }}
                  />
                </div>
              </div>
            );
          } else {
            // 自己为发送者
            return (
              <div className={styles.wrapper} key={index}>
                <div className={styles.right}>
                  <SenderItem
                    chatInfo={{
                      name: item.realName,
                      msgType: item.type,
                      chatType: 0,
                      avatarUrl: userAvatar,
                      content: item.content,
                      createTime: item.createTime,
                      fromId,
                      toId,
                      msgHeaders,
                    }}
                  />
                </div>
              </div>
            );
          }
        })}
        <div ref={messagesEndRef}></div>
      </div>
    </>
  );
};
export default PrivatePanel;

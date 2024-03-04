import React, { memo, type FC, useState, useRef, useEffect } from "react";
import { Button, Drawer } from "antd";
import { UnorderedListOutlined } from "@ant-design/icons";
import styles from "./ChatPanel.module.scss";
import ReceiverItem from "../ChatItem/ReceiverItem";
import SenderItem from "../ChatItem/SenderItem";
import { playSound } from "@/utils/sound";
import { useAppDispatch } from "@/store";
import { setShowChating } from "@/store/modules/setting";
interface IProps {
  groupDetail: any;
}

const GroupPanel: FC<IProps> = (props) => {
  const dispatch = useAppDispatch();

  const { groupDetail } = props;
  const messagesEndRef = useRef<any>(null);
  const userId = localStorage.getItem("userId");
  const [showGroupInfoDrawer, setShowGroupInfoDrawer] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // useEffect(() => {
  //   scrollToBottom();
  // }, [groupDetail]);
  return (
    <>
      <div className={styles.header}>
        <div className={styles.name}>{groupDetail?.groupInfo?.groupName}</div>
        <div
          className={styles.config}
          onClick={() => setShowGroupInfoDrawer(true)}
        >
          <UnorderedListOutlined style={{ verticalAlign: "baseline" }} />
        </div>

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
      <div className={styles.content}>
        {groupDetail?.currentChatList?.map((item) => {
          const { fromId } = item;
          // 自己为接收者
          if (fromId !== userId) {
            return (
              <div className={styles.wrapper} key={item._id}>
                <div className={styles.left}>
                  name: string type: number chatType?: number avatarUrl: string
                  createTime: string content: string
                  <ReceiverItem
                    chatInfo={{
                      name: item.realName,
                      msgType: item.msgType,
                      chatType: item.chatType,
                      avatarUrl: groupDetail?.groupInfo?.avatarUrl,
                      content: item.content,
                      createTime: item.createTime,
                    }}
                  />
                </div>
              </div>
            );
          } else {
            // 自己为发送者
            return (
              <div className={styles.wrapper} key={item.id}>
                <div className={styles.right}>
                  <SenderItem
                    chatInfo={{
                      name: item.realName,
                      msgType: item.msgType,
                      chatType: item.chatType,
                      avatarUrl: groupDetail?.groupInfo?.avatarUrl,
                      content: item.content,
                      createTime: item.createTime,
                    }}
                  />
                </div>
              </div>
            );
          }
        })}
        <div ref={messagesEndRef} />
      </div>
      <Drawer
        title="群聊信息"
        placement="right"
        open={showGroupInfoDrawer}
        onClose={() => setShowGroupInfoDrawer(false)}
      >
        <p>群聊名</p>
        <p>群成员列表</p>
      </Drawer>
    </>
  );
};
export default GroupPanel;

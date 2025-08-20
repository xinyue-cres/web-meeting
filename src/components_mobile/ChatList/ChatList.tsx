import React, { useState, type FC, useEffect } from "react";
import { PlusCircleOutlined } from "@ant-design/icons";
import { Card, Space, Avatar } from "antd";
import styles from "./ChatList.module.scss";
import Search from "../Search/Search";
import defaultAvatar from "../../assets/img/group.webp";
import ContactList from "../ContactList/ContactList";
import { getRecentMessageList } from "@/_mock/message";
import { useAppDispatch } from "@/hooks/useRedux";
import {
  getChatPageListAction,
  getPrivateChatListAction,
  getGroupChatListAction,
  setCurrentChatInfo,
} from "@/store/modules/message";
import { useSelector, useDispatch } from "react-redux";
import { formatTime } from "@/utils/format";
import { setCurrentChatIndex, setShowChating } from "@/store/modules/setting";
import ChatPanel from "../../components_mobile/ChatPanel/ChatPanel";

const ChatList: FC = (props) => {
  const chatPageList = useSelector((state: any) => state.message.chatPageList);
  const privateChatList = useSelector(
    (state: any) => state.message.privateChatList
  );
  const groupChatList = useSelector(
    (state: any) => state.message.groupChatList
  );
  const currentChatInfo = useSelector(
    (state: any) => state.message.currentChatInfo
  );
  const currentToolIndex = useSelector(
    (state: any) => state.setting.currentToolIndex
  );
  const currentChatIndex = useSelector(
    (state: any) => state.setting.currentChatIndex
  );
  const dispatch = useAppDispatch();

  // 获取聊天列表展示的数据
  // useEffect(() => {
  //   // dispatch(getChatPageListAction()).unwrap();
  //   // dispatch(getGroupChatListAction()).unwrap();
  //   // dispatch(getPrivateChatListAction()).unwrap;
  // }, []);

  useEffect(() => {
    // 选中某个聊天项执行
    if (currentChatIndex > 0) {
      getCurrentChatInfo(currentChatIndex);
    }
  }, [currentChatIndex, privateChatList]);

  // currentChatIndex发送变化时执行
  const getCurrentChatInfo = (index: number) => {
    if (index <= 0) return;
    // 第index个元素 对应index-1
    const obj = chatPageList[index - 1];
    if (obj) {
      // 私聊
      if (obj.userId) {
        const res = privateChatList.filter((item) => {
          return item.senderInfo.userId === obj.userId;//过滤出目标对象的私聊信息
        });
        // 之前有过聊天记录
        if (res.length) {
          dispatch(setCurrentChatInfo(res[0]));
        } else {
          const info = {
            currentChatList: [],
            senderInfo: {
              ...obj,
            },
          };
          dispatch(setCurrentChatInfo(info));
        }
      } else if (obj.groupId) {
        const res = groupChatList.filter((item) => {
          return item.groupInfo?.groupId === obj.groupId;
        });
        // 之前有过群聊
        if (res.length) {
          dispatch(setCurrentChatInfo(res[0]));
        } else {
          const info = {
            currentChatList: [],
            groupInfo: obj,
          };
          dispatch(setCurrentChatInfo(info));
        }
      }
    }
  };

  // const [isVisible, setIsVisible] = useState(false);

  const handleChooseChat = (index: number) => {
    dispatch(setShowChating(true));
    dispatch(setCurrentChatIndex(index + 1));
  };

  const chatListType =
    chatPageList &&
    chatPageList.map((item, index) => {
      return (
        <div
          className={`${styles["list-item"]} ${
            currentChatIndex === index + 1 ? styles["active"] : ""
          }`}
          style={item.loginState === 0 ? { filter: "grayscale(100%)" } : {}}
          onClick={() => {handleChooseChat(index); }}
          key={item.userId || item.groupId}
        >
          <div className={styles.left}>
            {item.realName && (
              <Avatar style={{ backgroundColor: "#fde3cf", color: "#f56a00", fontSize: "2.5vh" }}>
                {item.realName?.slice(0, 2)}
              </Avatar>
            )}
            {!item.realName && <img src={defaultAvatar} alt="" />}
          </div>
          <div className={styles.right}>
            <h4>
              {/* <span className={styles.name}> */}
              <span className={styles.name} >
                {item.realName || item.groupName}
              </span>
              <span>{formatTime(item.createTime)}</span>
            </h4>
            <p className={styles.message}>{item.lastContent}</p>
          </div>

          {/* <div className={styles.chatting}>
            {isVisible && <ChatPanel />}
          </div> */}
        </div>

      );
    });

  const inviteMeetingType = (
    <div>
      <Card className={styles["meeting-item"]}>
        <Space size={10}>
          <PlusCircleOutlined />
          邀请会议
        </Space>
      </Card>
    </div>
  );

  // 聊天界面中包含单人聊天 + 群聊
  return (
    <div className={styles["chat-list"]}>
      <div className={styles.search}>
        <Search />
      </div>
      <div>
        {currentToolIndex === 0 && chatListType}
        {currentToolIndex === 1 && <ContactList />}
        {currentToolIndex === 2 && inviteMeetingType}
      </div>
    </div>
  );
};
export default ChatList;

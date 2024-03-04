import React, { useEffect, useState } from "react";
import styles from "./ContactList.module.scss";
import type { FC } from "react";
import type { CollapseProps } from "antd";
import { Collapse, Tag, Tabs, List, Avatar } from "antd";
import type { TabsProps } from "antd";
import { getUserContactListService } from "@/api/user";
import { useAppDispatch } from "@/store";
import {
  setCurrentChatIndex,
  setCurrentToolIndex,
} from "@/store/modules/setting";
import { useSelector } from "react-redux";
import { addPrivateChatList, setChatPageList } from "@/store/modules/message";
const onChange = (key: any) => {};

const ContactList: FC = () => {
  const [contactList, setContactList] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const dispatch = useAppDispatch();
  useEffect(() => {
    getUserContactListService()
      .then((res) => {
        setContactList(res.contactList);
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);
  const chatPageList = useSelector((state: any) => state.message.chatPageList);
  const showFriendInfo = (item: any, index: number) => {
    setCurrentIndex(index);
  };

  const toChatPage = (user: any) => {
    const index = chatPageList.findIndex((item) => item.userId === user._id);
    if (index !== -1) {
      dispatch(setCurrentChatIndex(index + 1));
    } else {
      const newChatPageList = [
        ...chatPageList,
        {
          avatarUrl: user.avatarUrl,
          chatType: 0,
          createTime: Date.now(),
          lastContent: "",
          loginState: user.loginState,
          msgType: 0,
          realName: user.realName,
          userId: user._id,
          unread: 0,
        },
      ];
      dispatch(setCurrentChatIndex(chatPageList.length + 1));
      dispatch(setChatPageList(newChatPageList));
      const senderInfo = {
        userId: user._id,
        realName: user.realName,
        loginState: user.loginState,
        avatarUrl: user.avatarUrl,
      };
      dispatch(addPrivateChatList(senderInfo));
    }
    dispatch(setCurrentToolIndex(0));
  };

  const friendList = (
    <List
      itemLayout="horizontal"
      dataSource={contactList}
      renderItem={(item: any, index) => (
        <List.Item
          style={{
            filter: `${item.loginState} === 0 ? "grayscale(100%)": ""`,
            backgroundColor: `${
              currentIndex == index ? "#eee" : "transparent"
            }`,
          }}
          // onClick={() => showFriendInfo(item, index)}
          onClick={() => toChatPage(item)}
        >
          <List.Item.Meta
            // avatar={<Avatar src={Avatar} width={50} height={50}/>}
            avatar={
              <Avatar style={{ backgroundColor: "#fde3cf", color: "#f56a00", fontSize: "1em"}}>
                {item.realName.slice(0, 2)}
              </Avatar>
            }
            title={
              <p style={{fontSize: "2.2vh"}}>
                {item.realName}
              </p>
            } //此处为好友列表中的用户名
            description={
              item.loginState === 1 ? (
                <Tag color="green">在线</Tag>
              ) : (
                <Tag color="gray">离线</Tag>
              )
            }
          />
        </List.Item>
      )}
    />
  );
  const collapseItems: CollapseProps["items"] = [
    // {
    //   key: "1",
    //   label: "最近联系人",
    //   children: '',
    // },
    {
      key: "1",
      label: "我的好友",
      children: friendList,
    },
  ];
  // const tabItems: TabsProps["items"] = [
  //   {
  //     key: "1",
  //     label: "好友",
  //     children: (
  //       <Collapse
  //         size="small"
  //         items={collapseItems}
  //         ghost
  //         defaultActiveKey={["1"]}
  //         onChange={onChange}
  //       />
  //     ),
  //     style: { flex: 1 },
  //   },
  //   {
  //     key: "2",
  //     label: "群聊",
  //     children: <p>群聊</p>,
  //     style: { flex: 1 },
  //   },
  // ];

  return (
    // <Tabs
    //   size={"small"}
    //   centered
    //   style={{ width: "100%" }}
    //   defaultActiveKey="1"
    //   items={tabItems}
    //   onChange={onChange}
    // />

    <Collapse
      size="small"
      items={collapseItems}
      ghost
      defaultActiveKey={["1"]}
      onChange={onChange}
    />
  );
};

export default ContactList;

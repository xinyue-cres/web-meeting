import React, { useState, type FC } from "react";
import { Button, Input, Dropdown, MenuProps, Upload, UploadProps, message } from "antd";
import styles from "./ChatBox.module.scss";
import { useAppDispatch } from "@/hooks/useRedux";
import { userLoginAction } from "@/store/modules/user";
import { useSelector } from "react-redux";
import { GROUP_CHAT_TYPE, PRIVATE_CHAT_TYPE } from "@/constants";
import { FileUpload } from "../FileUpload";
import { sendMsg } from "@/utils/transfer";
import AudioUpload from "../AudioUpload";
import { BarChartOutlined, PlusCircleOutlined} from "@ant-design/icons";
import { setPrivateChatList, setChatPageList} from "@/store/modules/message"
import store from "@/store";
import {
  deleteMessageSocket,
  sendPrivateMsgSocket,
} from "../../utils/socket";
const { TextArea } = Input;


interface IProps {
  toId?: string;
  updateMsgRecordList?: (msg: any) => void;
}
const ChatBox: FC<IProps> = (props) => {
  const [chatInput, setChatInput] = useState("");
  const { updateMsgRecordList, toId } = props;
  const currentChatInfo = useSelector(
    (state: any) => state.message.currentChatInfo
  );
  const currentChatIndex = useSelector(
    (state: any) => state.setting.currentChatIndex
  );
  // 0为私聊 1为群聊
  const chatType = currentChatInfo.senderInfo
    ? PRIVATE_CHAT_TYPE
    : GROUP_CHAT_TYPE;
  const dispatch = useAppDispatch();

  const handleKeySendMsg = (e) => {
    // 同时按下回车和shift键发送消息 为什么e.keycode(已被弃用)-> key/code
    console.log(e.code);
    if (e.key === "Enter" && e.shiftKey) {
      e.preventDefault();
      handleSendTextMsg();
    }
  };
  // 发送消息
  const handleSendTextMsg = async () => {
    if (!chatInput.trim()) {
      message.warning("不能发送空内容");
      return;
    }
    switch (chatType) {
      case PRIVATE_CHAT_TYPE:
        await sendMsg([currentChatInfo.senderInfo.userId], chatInput, 0, 0);
        break;
      case GROUP_CHAT_TYPE:
        // TODO 群聊
        break;
    }
    setChatInput("");
  };

  const handleDeleteChat = async ( fromId, toId ) => {
    await deleteMessageSocket(fromId, toId);
    // console.log("xxxxxxxxxxxxxx", toId);

    // store.dispatch(setPrivateChatList([]));
    // store.dispatch(setChatPageList([]));
  };

  const items: MenuProps["items"] = [
    {
      key: "0",
      label: "清除所有聊天记录",
      icon: <BarChartOutlined />,
      onClick: () => handleDeleteChat( localStorage.getItem("userId"), currentChatInfo.senderInfo.userId ),
    },
  ];

  return (
    <div className={styles["chat-box"]}>
      <div className={styles["function-bar"]}>
        <div className={styles["left-bar"]}>
          <div className={styles.audio}>
            <AudioUpload />
          </div>
          <div className={styles.file}>
            <FileUpload />
          </div>
        </div>
        <div className={styles.items}>
          <Dropdown
            menu={{ items }}
            placement="top"
            trigger={["click"]}
          >
            <PlusCircleOutlined  />
          </Dropdown>
        </div>
      </div>
      <TextArea
        value={chatInput}
        onChange={(e) => setChatInput(e.target.value)}
        onKeyPress={handleKeySendMsg}
        placeholder="请输入聊天信息"
        autoSize={{ minRows: 4, maxRows: 4 }}
        bordered={false}
      />
      <div className={styles.sendBtn}>
        <Button type="primary" ghost onClick={handleSendTextMsg}>
          发送
        </Button>
      </div>
    </div>
  );
};

export default ChatBox;

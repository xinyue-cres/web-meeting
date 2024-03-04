import React, { useState, type FC, useEffect, memo } from "react";
import { SmileOutlined } from "@ant-design/icons";
import { Modal, notification, Space, Button } from "antd";
import { useSelector } from "react-redux";

import styles from "./Home.module.scss";
import ToolBar from "../../components_mobile/ToolBar/ToolBar";
import ChatList from "../../components_mobile/ChatList/ChatList";
import ChatPanel from "../../components_mobile/ChatPanel/ChatPanel";
import ContactPanel from "@/components_mobile/ContactPanel/ContactPanel";
import MeetingPanel from "@/components_mobile/MeetingPanel/MeetingPanel";
import { initSocket } from "@/utils/socket";
import { useAppDispatch } from "@/store";
import { setShowMeeting } from "@/store/modules/setting";
import { useLocation, useNavigate } from "react-router-dom";
import { getAllPublicKeyService } from "@/api/key";

const Home: FC = memo(() => {
  const [chatInfo, setChatInfo] = useState({});
  const dispatch = useAppDispatch();
  const chatInfoList = useSelector((state: any) => state.message.chatInfoList);
  const [api, contextHolder] = notification.useNotification();

  
  const openNotification = (description) => {
    const btn = (
      <Space>
        <Button
          type="primary"
          size="small"
          onClick={() => {
            dispatch(setShowMeeting(true));
            api.destroy();
          }}
          >
          加入
        </Button>
        <Button
          danger
          type="primary"
          size="small"
          onClick={() => api.destroy()}
          >
          拒绝
        </Button>
      </Space>
    );
    api.open({
      message: "收到一条会议邀请",
      description,
      btn,
      icon: <SmileOutlined style={{ color: "#108ee9" }} />,
    });
  };
  const currentToolIndex = useSelector(
    (state: any) => state.setting.currentToolIndex
  );
  const currentMeeting = useSelector(
    (state: any) => state.setting.currentMeeting
  );
  const showChating = useSelector((state: any) => state.setting.showChating);
  const showMeeting = useSelector((state: any) => state.setting.showMeeting);
  // 进入首页后手动连接
  useEffect(() => {
    // 获取他人公钥信息
    getAllPublicKeyService().then((res) => {
      localStorage.setItem("publicKeys", JSON.stringify(res));
    });
    const socket = initSocket();
    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    console.log("currentMeeting.meetingName", currentMeeting);
    if (currentMeeting.msg) {
      openNotification(currentMeeting.msg);
    }
  }, [currentMeeting]);

  // const nav = useNavigate();
  // useEffect(() => {
  //   if (!localStorage.getItem("token")) {
  //     nav("/login");
  //   }
  // }, [nav]);

  const HomeContent = (
    <>
      <div className={styles["basic-layout"]}>
        <div className={styles.toolbar}>
          <ToolBar />
        </div>
        <div className={styles.list}>
          {/* currentToolIndex区分是哪个选项 */}
          <ChatList />
        </div>
      </div>

      {/* 聊天界面 */}
      <div>
        {
          showChating ? (
            <div className={styles.chatting} >
              {currentToolIndex === 0 && <ChatPanel />}
              {currentToolIndex === 1 && <ContactPanel />}
            </div>
          ) : ''
        }
      </div>
      

      {showMeeting && (
        <div className={styles.meeting}>
          <h2 className={styles.fold}></h2>
          <h2
            className={styles.exit}
            onClick={() => dispatch(setShowMeeting(false))}
          >
            X
          </h2>
          <MeetingPanel meetingName={currentMeeting.meetingName} />
        </div>
      )}
      {contextHolder}
    </>
  );

  return <div>{localStorage.getItem("token") && HomeContent}</div>;
});
export default Home;

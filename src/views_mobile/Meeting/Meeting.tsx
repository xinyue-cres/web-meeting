import React, { type FC, memo } from "react";
import { JitsiMeeting } from "@jitsi/react-sdk";
import { Button, Switch, Space, message, notification } from "antd";

import { useState } from "react";
const Meeting: FC = memo(() => {
  const [isShow, setIsShow] = useState(false);
  const [messageApi, messageContextHolder] = message.useMessage();
  const [noticeApi, noticeContextHolder] = notification.useNotification();
  const meetingInfo = {
    displayName: "xdu-stu1",
    email: "xdu-stu1@gmail.com",
    roomName: "会议1" + Math.random(),
  };
  const handleMeeting = (type: boolean) => {
    messageApi.info(`当前信息：${JSON.stringify(meetingInfo)}`);
    setIsShow(type);
  };
  const openNotification = () => {
    const btn = (
      <Space>
        <Button
          type="primary"
          size="small"
          onClick={() => {
            handleMeeting(true);
            noticeApi.destroy();
          }}
        >
          加入
        </Button>
        <Button
          danger
          type="primary"
          size="small"
          onClick={() => noticeApi.destroy()}
        >
          拒绝
        </Button>
      </Space>
    );
    noticeApi.open({
      message: "会议邀请",
      description: `用户${meetingInfo.displayName}邀请您加入会议`,
      btn,
      duration: 0,
    });
  };

  const onChange = (checked: boolean) => {
    if (checked) {
      openNotification();
    }
  };

  return (
    <>
      {messageContextHolder}
      {noticeContextHolder}
      <Space>
        <Switch onChange={onChange} />
        会议邀请
        <Button type="primary" onClick={() => handleMeeting(true)}>
          加入会议
        </Button>
        <Button type="primary" onClick={() => handleMeeting(false)}>
          离开会议
        </Button>
      </Space>
      {/*domain={"127.0.0.1:8080"}*/}
      {isShow && (
        <JitsiMeeting
          roomName={meetingInfo.roomName}
          configOverwrite={{
            startWithAudioMuted: true,
            disableModeratorIndicator: true,
            startScreenSharing: true,
            enableEmailInStats: false,
          }}
          interfaceConfigOverwrite={{
            DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
          }}
          userInfo={{
            displayName: meetingInfo.displayName,
            email: meetingInfo.email,
          }}
          onApiReady={(externalApi: any) => {
            // here you can attach custom event listeners to the Jitsi Meet External API
            // you can also store it locally to execute commands
          }}
          getIFrameRef={(iframeRef: any) => {
            iframeRef.style.height = "95vh";
            iframeRef.style.width = "100vw";
          }}
        />
      )}
    </>
  );
});

export default Meeting;

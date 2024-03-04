import React, { useState, type FC } from "react";
import { JitsiMeeting } from "@jitsi/react-sdk";
import styles from "./MeetingPanel.module.scss";
import { meetingURL } from "@/config";
interface IMeetingProps {
  meetingName: string;
}
const MeetingPanel: FC<IMeetingProps> = (props) => {
  const { meetingName } = props;
  return (
    <div className={styles["meeting-panel"]}>
      <JitsiMeeting
        domain={meetingURL}
        roomName={`新会议${meetingName}`}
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
          displayName: localStorage.getItem("username") as string,
          email: "random@gmail.com",
        }}
        onApiReady={(externalApi: any) => {
          // here you can attach custom event listeners to the Jitsi Meet External API
          // you can also store it locally to execute commands
        }}
        getIFrameRef={(iframeRef: any) => {
          iframeRef.style.height = "100%";
          iframeRef.style.width = "100%";
        }}
      />
    </div>
  );
};
export default MeetingPanel;

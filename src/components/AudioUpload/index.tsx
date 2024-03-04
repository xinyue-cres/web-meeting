import { FC, useEffect, useState } from "react";
import {
  AudioOutlined,
  AudioTwoTone,
  PoweroffOutlined,
} from "@ant-design/icons";
import { Button, Modal, message } from "antd";
import styles from "./index.module.scss";
import { useSelector } from "react-redux";
import { MSG_TYPE } from "@/constants";
import { sendMsg } from "@/utils/transfer";
const AudioUpload: FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [audioStyle, setAudioStyle] = useState({
    fontSize: "40px",
    color: "red",
  });
  const [audioChunk, setAudioChunk] = useState<any>();
  const [audioURL, setAudioURL] = useState<string>("");
  const [showControl, setShowControl] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<any>({});
  const currentChatInfo = useSelector(
    (state: any) => state.message.currentChatInfo
  );
  const onSuccess = function (stream) {
    setMediaRecorder(new MediaRecorder(stream));
  };
  const onError = function (err) {
    console.log("The following error occured: " + err);
  };
  const prepare = () => {
    if (navigator.mediaDevices) {
      const constraints = { audio: true };
      navigator.mediaDevices
        .getUserMedia(constraints)
        .then(onSuccess)
        .catch(onError);
    }
  };
  useEffect(() => {
    prepare();
  }, []);
  useEffect(() => {
    mediaRecorder.ondataavailable = function (e) {
      // {size: 24480, type: 'audi/webm;codecs=opus'}
      console.log("e.data", e.data);
      if (isModalOpen) {
        // 用户没有关闭弹窗时才录音
        setAudioChunk(e.data);
      }
    };
    mediaRecorder.onstop = function (e) {
      console.log("data available after MediaRecorder.stop() called.");
    };
  }, [mediaRecorder, isModalOpen]);

  useEffect(() => {
    if (audioChunk) {
      const blob = new Blob([audioChunk], { type: "audio/ogg; codecs=opus" });
      setAudioURL(window.URL.createObjectURL(blob));
      setShowControl(true);
    }
  }, [audioChunk]);

  const resetControl = () => {
    // setMediaRecorder({});
    setShowControl(false);
    setAudioURL("");
  };
  const startRecord = () => {
    resetControl();
    if (mediaRecorder && mediaRecorder.state === "inactive") {
      mediaRecorder.start();
      setAudioStyle({ ...audioStyle, color: "#52c41a" });
    }
  };
  const stopRecord = () => {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      // 异步代码
      mediaRecorder.stop();
      setAudioStyle({ ...audioStyle, color: "red" });
    }
  };
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleSendAudio = () => {
    if (!audioChunk) {
      message.warning("请输入语音内容");
      return;
    }
    const reader = new FileReader();
    reader.onload = async function (e) {
      const bytes = new Uint8Array(e.target?.result as ArrayBuffer);
      const fileData = {
        file: bytes,
        fileName: "录音" + Math.random().toString(16).substr(2, 4),
        fileType: audioChunk.type,
        fileExtension: "ogg",
        fileSize: audioChunk.size,
      };
      sendMsg(
        [currentChatInfo.senderInfo.userId],
        fileData,
        MSG_TYPE.AUDIO_MSG,
        0
      );
    };
    reader.readAsArrayBuffer(audioChunk);
    resetControl();
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    stopRecord();
    resetControl();
    setIsModalOpen(false);
  };

  return (
    <>
      <AudioOutlined onClick={showModal} />
      <Modal
        title="录制语音"
        open={isModalOpen}
        onOk={handleSendAudio}
        onCancel={handleCancel}
        okText="发送语音"
        cancelText="取消"
      >
        <div className={styles["logo-area"]}>
          <AudioTwoTone twoToneColor={audioStyle.color} style={audioStyle} />
        </div>

        <div className={styles["audio-control"]}>
          <audio controls={showControl} src={audioURL}></audio>
        </div>

        <div className={styles["record-group"]}>
          <Button
            type="primary"
            icon={<AudioOutlined />}
            className={styles["record-btn"]}
            onClick={startRecord}
          >
            开始录制
          </Button>
          <Button
            type="primary"
            danger
            icon={<PoweroffOutlined />}
            onClick={stopRecord}
          >
            结束录制
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default AudioUpload;

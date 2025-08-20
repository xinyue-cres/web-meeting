import { message } from "antd";
/**
 * 初始化socketIO-client
 */
import { io } from "socket.io-client";
import { openNotification } from "@/utils/notify";
import store from "@/store";
import {
  setChatPageList,
  setGroupChatList,
  setPrivateChatList,
  updatePrivateChatList,
} from "@/store/modules/message";
import {
  setCurrentChatIndex,
  setCurrentMeeting,
  setShowMeeting,
} from "@/store/modules/setting";
import { wsURL, config } from "@/config";
import { generateId } from "./random";
const socket = io(wsURL, config);

export const initSocket = () => {
  socket.auth = {
    token: localStorage.getItem("token"),
  };
  registerEvent();
  // 登录时将用户名传递给后端 与socketID绑定
  socket.connect();
  return socket;
};

export const closeSocket = async () => {
  // await socket.disconnect();
  socket.emit("log out");
};//用户断开连接(点击退出按钮)

export const registerEvent = () => {
  socket.on("connect", () => {
    // 从缓存中获取sessionID
    // const socketId = localStorage.getItem("socketId") ?? socket.id
    let socketId = localStorage.getItem("socketId");
    if (!socketId) {
      socketId = socket.id;
      localStorage.setItem("socketId", socketId);
    }
    console.log("socket.auth", socket.auth);
    // socket.auth = {
    //   socketId,
    // };
  });

  socket.on("initChatList", (args) => {
    const { chatPageList, privateChatList, groupChatList } = args;
    store.dispatch(setChatPageList(chatPageList));
    store.dispatch(setPrivateChatList(privateChatList));
    store.dispatch(setGroupChatList(groupChatList));
  });

  socket.on("receivePrivateMessage", (args) => {
    store.dispatch(updatePrivateChatList(args));
  });

  socket.on("inviteMeeting", (args) => {
    const { msg, meetingName } = args;
    setTimeout( () => {
      store.dispatch(setCurrentMeeting({ meetingName, msg }));
    },10*1000);
  });

  // 成功创建群聊
  socket.on("inviteGroup", (args) => {});

  socket.on("users", (args) => {
    openNotification("当前用户", args);
  });
  socket.on("disconnect", async () => {
    console.log("disconnect");
  });
  socket.onAny((event, ...args) => {
    console.log(event, args);
  });
};
// 登录时将用户名传递给后端 与socketID绑定
export const createSession = () => {
  socket.emit("createSession", { token: localStorage.getItem("token") });
};

export const inviteMeetingSocket = (ids) => {
  const meetingName = generateId();
  socket.emit("inviteMeeting", {
    ids,
    meetingName,
  });
  store.dispatch(
    setCurrentMeeting({
      msg: "会议创建成功,是否立刻进入会议?",
      meetingName,
    })
  );
};
export const inviteGroupSocket = (ids) => {
  const state = store.getState();
  const { chatPageList, privateChatList, groupChatList } = state.message;
  socket.emit(
    "inviteGroup",
    {
      ids,
    },
    async (resp) => {
      const newPageList = [...chatPageList];
      newPageList.push(resp);
      store.dispatch(setChatPageList(newPageList));
      // 状态更新可能是异步的
      store.dispatch(setCurrentChatIndex(newPageList.length));
    }
  );
};
export const userEnter = (publicKey: string) => {
  socket.emit("USER_ENTER", {
    publicKey,
  });
};

// /**
//  * 发送私聊信息
//  * @param content 信息内容 文本/base64编码结果
//  * @param toId 发送给
//  * @param msgType 消息类型 0-文本 1-图片 2-文件 3-语音
//  */
// export const sendPrivateMsgSocket = (
//   content: any,
//   toId: string,
//   msgType: number
// ) => {
//   const sendMsg = { content, toId, msgType };
//   // 包含内容和接收者id
//   socket.emit("sendPrivateMessage", sendMsg, (args) => {
//     const { msg, currentChat, senderInfo, success } = args;
//     if (success) {
//       store.dispatch(
//         updatePrivateChatList({
//           currentChat,
//           senderInfo,
//         })
//       );
//     } else {
//       message.error(msg);
//     }
//   });
// };

/**
 * 发送私聊消息
 */
export const sendPrivateMsgSocket = (
  content: any,
  toId: string,
  msgType: number,
  enableEncryption: boolean = true
) => {
  const sendMsg = { content, toId, msgType, enableEncryption };
  console.log("私聊消息", sendMsg);
  // // 包含内容和接收者id
  socket.emit("sendEncryptedPrivateMessage", sendMsg, (args) => {
    const { msg, currentChat, senderInfo, success } = args;
    if (success) {
      console.log("current", {
        currentChat,
        senderInfo,
      });
      store.dispatch(
        updatePrivateChatList({
          currentChat,
          senderInfo,
        })
      );
    } else {
      message.error(msg);
    }
  });
};

export const sendLargeFileSocket = async (
  content: any,
  toId: string,
  msgType: number,
  enableEncryption: boolean = true
) => {
  return new Promise((resolve, reject) => {
    const sendMsg = { content, toId, msgType, enableEncryption };
    console.log("大文件消息", sendMsg);
    socket.emit("sendLargeFile", sendMsg, (args) => {
      console.log("收到的callback", args);
      resolve(args);
    });
  });
};

export const sendMergeFileSocket = async (
  content: any,
  toId: string,
  msgType: number,
  enableEncryption: boolean = true
) => {
  return new Promise((resolve, reject) => {
    const sendMsg = { content, toId, msgType, enableEncryption };
    console.log("sendMergeFileSocket", sendMsg);
    socket.emit("mergeLargeFile", sendMsg, (args) => {
      resolve(args);
    });
  });
};

export const sendGroupMsgSocket = () => {};
export default socket;

export const deleteMessageSocket = async (
  fromId: string,
  toId: string,
) => {
  return socket.emit("deleteMessage", fromId, toId);
};
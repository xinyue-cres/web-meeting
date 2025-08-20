import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@/store";
import { getAllOfflineMsgService } from "@/api/message";
import {
  getChatPageList,
  getPrivateChatList,
  getGroupChatList,
} from "@/_mock/message";
import { playSound } from "@/utils/sound";
import { message } from "antd";
import { decryptMessage } from "@/utils/keyManage";

interface MessageState {
  // 聊天列表页面展示的消息
  chatPageList: any;
  // 聊天消息页面的私聊消息
  privateChatList: any;
  // 聊天消息页面的群聊消息
  groupChatList: any;
  // 当前选中的聊天列表， 包含发送者/房间信息 最新的一条消息
  currentChatInfo: any;
}

const initialState: MessageState = {
  chatPageList:
    JSON.parse(localStorage.getItem("chatPageList") as string) ?? [],
  privateChatList: [],
  groupChatList: [],
  currentChatInfo: {},
};

export const getChatPageListAction = createAsyncThunk(
  "getChatPageList",
  async () => {
    try {
      // const res = await getAllOfflineMsgService();
      // return res;
      return getChatPageList();
    } catch (err) {
      return Promise.reject(err);
    }
  }
);

export const getPrivateChatListAction = createAsyncThunk(
  "getPrivateChatList",
  async () => {
    try {
      // const res = await getAllOfflineMsgService();
      // return res;
      return getPrivateChatList();
    } catch (err) {
      return Promise.reject(err);
    }
  }
);

export const getGroupChatListAction = createAsyncThunk(
  "getGroupChatList",
  async () => {
    try {
      // const res = await getAllOfflineMsgService();
      // return res;
      return getGroupChatList();
    } catch (err) {
      return Promise.reject(err);
    }
  }
);

// 创建slice 包含action和reducer
const messageSlice = createSlice({
  name: "message",
  initialState,
  //  rtk优化actions描述状态的改变 存放处理数据的逻辑，不能使用异步逻辑
  reducers: {
    setChatPageList(
      state,
      action: PayloadAction<MessageState["chatPageList"]>
    ) {
      let chatPageListCopy = action.payload;
      chatPageListCopy = chatPageListCopy.map((item) => {
        const { lastContent, msgHeaders, userId, fromId, msgType } = item;
        const isSender = fromId === localStorage.getItem("userId");
        const toId = isSender ? userId : localStorage.getItem("userId");
        let dealedContent;
        if (msgType === 0) {
          dealedContent = decryptMessage(
            lastContent,
            msgHeaders,
            fromId,
            toId,
            isSender
          );
        } else if (msgType === 1) {
          dealedContent = "[图片]";
        } else if (msgType === 2) {
          dealedContent = "[文件]";
        } else if (msgType === 3) {
          dealedContent = "[语音]";
        }
        return {
          ...item,
          lastContent: dealedContent,
        };
      });
      state.chatPageList = chatPageListCopy;
      localStorage.setItem("chatPageList", JSON.stringify(action.payload));
    },
    setPrivateChatList(
      state,
      action: PayloadAction<MessageState["privateChatList"]>
    ) {
      const privateListCopy = action.payload.map((chat) => ({
        ...chat,
        currentChatList: chat.currentChatList.map((item) => {
          const { content, msgHeaders, userId, fromId, type: msgType } = item;
          const isSender = fromId === localStorage.getItem("userId");
          const toId = isSender ? userId : localStorage.getItem("userId");
          return {
            ...item,
            content:
              msgType === 0
                ? decryptMessage(content, msgHeaders, fromId, toId, isSender)
                : content,
          };
        }),
      }));

      // Now we are setting a new object for the state, not mutating the existing one.
      state.privateChatList = privateListCopy;
    },

    addPrivateChatList(
      state,
      action: PayloadAction<MessageState["privateChatList"]>
    ) {
      state.privateChatList.push({
        senderInfo: action.payload,
        currentChatList: [],
      });
    },
    setGroupChatList(
      state,
      action: PayloadAction<MessageState["groupChatList"]>
    ) {
      state.groupChatList = action.payload;
    },
    setCurrentChatInfo(
      state,
      action: PayloadAction<MessageState["currentChatInfo"]>
    ) {
      state.currentChatInfo = action.payload;
    },
    updatePrivateChatList(state, action: PayloadAction<any>) {
      /*
        更新私聊的三种情况
        1. 用户选中好友，准备开始聊天
          { senderInfo: {xx}, currentChatList: [] }
        2. 用户发送消息
          { senderInfo: {xx}, currentChatList.push}
        3. 用户接收消息
          { senderInfo: {xx}, currentChatList.push}
      */
      console.log(2);
      const { currentChat, senderInfo } = action.payload;
      const privateChatListCopy = [...state.privateChatList];
      const chatPageListCopy = [...state.chatPageList];
      const currentChatCopy = JSON.parse(JSON.stringify(currentChat));
      console.log(3);
      if (!currentChatCopy) {
        // TODO 初始逻辑
        message.error("消息发送失败");
        return;
      } else {
        console.log("currentChat", currentChat);
        const {
          toId,
          fromId,
          type: msgType,
          content,
          msgHeaders,
        } = currentChat;
        console.log("currentChat", currentChat);
        const userId = localStorage.getItem("userId");
        // 我发送消息 fromId == userId 他人作为接收方
        const isSender = fromId === userId;
        const searchId = isSender ? toId : fromId;
        const idx = privateChatListCopy.findIndex((item) => {
          return item.senderInfo.userId === searchId;
        });
        if (msgType === 0) {
          currentChatCopy.content = decryptMessage(
            content,
            msgHeaders,
            fromId,
            toId,
            isSender
          );
        }

        if (idx !== -1) {
          // 如果是大文件 采取更新操作
          console.log(
            "privateChatListCopy[idx].currentChatList",
            privateChatListCopy[idx].currentChatList
          );
          if (currentChat.fileId && currentChat.filePercent !== 0) {
            privateChatListCopy[idx].currentChatList = privateChatListCopy[
              idx
            ]?.currentChatList?.map((chat) => {
              const currentfileId = JSON.parse(chat.content).fileId;
              if (currentfileId && currentfileId === currentChat.fileId) {
                return {
                  ...chat,
                  content: JSON.stringify({
                    ...JSON.parse(chat.content),
                    filePercent: currentChat.filePercent,
                  }),
                };
              }
              return chat;
            });
          } else {
            privateChatListCopy[idx]?.currentChatList?.push(currentChatCopy);
          }

          const cidx = chatPageListCopy.findIndex((item) => {
            return item.userId && item.userId === searchId;
          });
          let lastContent = currentChatCopy.content;
          const msgType = currentChat.type;
          if (msgType === 1) {
            lastContent = "[图片]";
          } else if (msgType === 2) {
            lastContent = "[文件]";
          } else if (msgType === 3) {
            lastContent = "[语音]";
          }
          chatPageListCopy[cidx].lastContent = lastContent;
        } else {
          // 收到他人的消息
          privateChatListCopy.push({
            senderInfo: {
              userId: senderInfo._id,
              realName: senderInfo.realName,
              loginState: senderInfo.loginState,
              avatarUrl: senderInfo.avatarUrl,
            },
            currentChatList: [currentChatCopy],
          });
          let dealedContent = currentChat.content;
          const msgType = currentChat.type;
          if (msgType === 1) {
            dealedContent = "[图片]";
          } else if (msgType === 2) {
            dealedContent = "[文件]";
          } else if (msgType === 3) {
            dealedContent = "[语音]";
          }
          chatPageListCopy.push({
            userId: senderInfo._id,
            realName: senderInfo.realName,
            loginState: senderInfo.loginState,
            avatarUrl: senderInfo.avatarUrl,
            createTime: currentChat.createTime,
            lastContent: dealedContent,
            unread: 0,
            msgType: currentChat.type,
            chatType: 0,
          });
        }
        state.chatPageList = chatPageListCopy;
        state.privateChatList = privateChatListCopy;
      }
      playSound();
    },
    clearMessageList(state) {
      state.chatPageList = [];
      state.privateChatList = [];
      state.groupChatList = [];
      state.currentChatInfo = {};
      localStorage.removeItem("chatPageList");
      localStorage.removeItem("privateChatList");
      localStorage.removeItem("groupChatList");
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getChatPageListAction.fulfilled, (state, { payload }) => {
        state.chatPageList = payload;
      })
      .addCase(getPrivateChatListAction.fulfilled, (state, { payload }) => {
        state.privateChatList = payload;
      })
      .addCase(getGroupChatListAction.fulfilled, (state, { payload }) => {
        state.groupChatList = payload;
      });
  },
});

export const {
  setChatPageList,
  setPrivateChatList,
  setGroupChatList,
  setCurrentChatInfo,
  addPrivateChatList,
  clearMessageList,
  updatePrivateChatList,
} = messageSlice.actions;

export default messageSlice.reducer;

import SparkMD5 from "spark-md5";
import { v4 } from "uuid";

import store from "@/store";
import { updatePrivateChatList } from "@/store/modules/message";
import { MAX_UPLOAD_FILE_SIZE } from "@/constants";

import { prepareLargeFile, prepareMessage } from "./keyManage";
import {
  sendLargeFileSocket,
  sendMergeFileSocket,
  sendPrivateMsgSocket,
} from "./socket";
import { enableEncryption } from "@/config";
import { MSG_TYPE, CHAT_TYPE } from "@/constants";

export const getFileType = (fileSize: number, fileExt: string) => {
  // 大文件/图片均视为大文件
  if (fileSize >= MAX_UPLOAD_FILE_SIZE) {
    return MSG_TYPE.FILE_MSG;
  }
  if (["png", "jpg", "jpeg", "gif"].includes(fileExt)) {
    return MSG_TYPE.IMG_MSG;
  }
  if (fileExt === "ogg") return MSG_TYPE.AUDIO_MSG;
  return MSG_TYPE.FILE_MSG;
};
/**
 * 发送消息
 * @param toIds 接收者id数组
 * @param content 消息内容
 * @param msgType 消息类型 0-文本 1-图片 2-文件 3-语音
 * @param chatType 0-私聊 1-群聊
 * @param isEncrypted 是否加密
 */

export const sendMsg = async (
  toIds: string[],
  content: any,
  msgType: number,
  chatType: number
) => {
  const fromId = localStorage.getItem("userId") || "";
  let msgToSend;
  switch (msgType) {
    case MSG_TYPE.TEXT_MSG:
      if (enableEncryption) {
        const [encryptedMsg, msgHeaders] = prepareMessage(
          content,
          fromId,
          toIds
        );
        msgToSend = {
          encryptedMsg,
          msgHeaders,
        };
      }
      break;
    case MSG_TYPE.IMG_MSG:
    case MSG_TYPE.FILE_MSG:
    case MSG_TYPE.AUDIO_MSG:
      console.log("获取的content", content);
      // 只对文件内容进行加密，元信息不加密
      const { file, fileExtension, fileName, fileSize } = content;
      if (enableEncryption) {
        const [encryptedFile, msgHeaders] = await prepareMessage(
          file,
          fromId,
          toIds,
          true
        );
        msgToSend = {
          encryptedMsg: {
            file: encryptedFile,
            fileExtension,
            fileName,
            fileSize,
          },
          msgHeaders,
        };
        console.log("msgToSend", msgToSend);
      }
      break;
  }
  if (chatType === CHAT_TYPE.PRIVATE_CHAT) {
    sendPrivateMsgSocket(msgToSend, toIds[0], msgType, enableEncryption);
  } else {
    // TODO 群聊逻辑
  }
};

const getFileChunks = (
  file,
  chunkSize = MAX_UPLOAD_FILE_SIZE
): Promise<[any[], string]> => {
  return new Promise((resolve) => {
    const blobSlice = File.prototype.slice;
    const chunks = Math.ceil(file.size / chunkSize);
    let currentChunk = 0;
    const spark = new SparkMD5.ArrayBuffer();
    const reader = new FileReader();
    const chunkList: any[] = [];
    reader.onload = function (e: any) {
      const chunkContent = e.target.result;
      spark.append(chunkContent);
      currentChunk++;
      if (currentChunk >= chunks) {
        const fileHash = spark.end();
        resolve([chunkList, fileHash]);
      } else {
        loadNext();
      }
    };

    reader.onerror = function (e) {
      console.warn("读取失败");
    };

    const loadNext = () => {
      const start = currentChunk * chunkSize;
      const end = Math.min(file.size, start + chunkSize);
      const chunk = blobSlice.call(file, start, end);
      // 获取的是文件描述 而不是真正的内容
      chunkList.push({
        chunk,
        size: chunk.size,
        name: file.name,
        percent: 0,
      });
      // 读取文件真正内容
      reader.readAsArrayBuffer(chunk);
    };

    loadNext();
  });
};

const processChunk = (chunk) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = function (e) {
      const bytes = new Uint8Array(e.target?.result as ArrayBuffer);
      resolve(bytes);
    };
    reader.onerror = function (e) {
      reject(e);
    };
    reader.readAsArrayBuffer(chunk);
  });
};
export const sendLargeFile = async (
  toIds: string[],
  content: any,
  msgType: number,
  chatType: number
) => {
  const fromId = localStorage.getItem("userId") || "";
  let msgToSend;
  console.log("largeFile", content);
  const { file, fileExtension, fileName, fileSize } = content;
  const fileId = v4();
  // 大文件首先更新聊天列表
  const currentChat = {
    fromId: localStorage.getItem("userId"),
    toId: toIds[0],
    content: JSON.stringify({
      fileId,
      fileUrl: "",
      fileName,
      fileSize,
      fileExtension,
      filePercent: 0,
    }),
    type: msgType,
    msgHeaders: null,
  };
  store.dispatch(
    updatePrivateChatList({
      currentChat,
      senderInfo: null,
    })
  );
  // 大文件分片
  const [chunkList, fileHash] = await getFileChunks(file);
  const newChunkList: any[] = [];
  for (const item of chunkList) {
    const chunk = item.chunk;
    const processedChunk = await processChunk(chunk);
    newChunkList.push({
      ...item,
      chunk: processedChunk,
    });
  }
  if (enableEncryption) {
    const [encryptedList, msgHeaders] = await prepareLargeFile(
      newChunkList,
      fromId,
      toIds
    );
    const promiseList = encryptedList.map((item, index) => {
      const msgToSend = {
        encryptedMsg: {
          fileId,
          file: item,
          fileName: `${fileName}-${fileHash}-${index}`,
          fileExtension,
          fileSize,
        },
        msgHeaders,
      };
      return sendLargeFileSocket(
        msgToSend,
        toIds[0],
        msgType,
        enableEncryption
      );
    });
    console.log("promiseList", promiseList);
    Promise.all(promiseList).then((res) => {
      console.log("全部成功了！");
      const msgToSend = {
        encryptedMsg: {
          fileId,
          fileName,
          fileExtension,
          fileSize,
        },
        msgHeaders,
      };
      sendMergeFileSocket(msgToSend, toIds[0], msgType, enableEncryption).then(
        (res: any) => {
          console.log("合并成功回调", res);
          const { currentChat, senderInfo } = res;
          console.log(1);
          store.dispatch(
            updatePrivateChatList({
              currentChat,
              senderInfo,
            })
          );
        }
      );
    });
  }
};

export const mergeFile = async () => {};
const sendTextMsg = (content: any) => {
  console.log(content);
};
const sendImgMsg = (content: any) => {
  console.log(content);
};
const sendFileMsg = (content: any) => {
  console.log(content);
};

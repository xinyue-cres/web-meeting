const avatar1 =
  "https://img0.baidu.com/it/u=2868204709,2797019486&fm=253&app=138&size=w931&n=0&f=JPEG&fmt=auto?sec=1696438800&t=ac193eb3fc1ff8d1016ec820d8687b5f";
const avatar2 =
  "https://img1.baidu.com/it/u=3162597535,1356414552&fm=253&app=138&size=w931&n=0&f=JPEG&fmt=auto?sec=1696438800&t=20c24634e55171adc02190384b395bb0";
export const avatar3 =
  "https://img2.baidu.com/it/u=181751546,261122101&fm=253&app=138&size=w931&n=0&f=JPEG&fmt=auto?sec=1696438800&t=f63ab94f8c7f1daac1992488f65ca00a";

const chatPageList = [
  {
    userId: "651d07d4c41cd8e4cf40cae6",
    realName: "小红",
    loginState: 0,
    avatarUrl: avatar1,
    lastContent: "我是小红",
    time: 1696928779,
    createTime: "2023-10-04T06:35:08.059Z",
    unread: 2,
    msgType: 0,
    chatType: 0,
  },
  {
    groupId: "a324c920-6747-11ee-8f2b-7f7024d473f5",
    groupName: "小明的群聊",
    avatarUrl: "",
    createTime: "2023-10-06T06:35:08.059Z",
    lastContent: "小明: 111",
    unread: 0,
    msgType: 0,
    chatType: 1,
  },
];

const privateChatList = [
  {
    senderInfo: {
      userId: "651d07d4c41cd8e4cf40cae6",
      realName: "小红",
      loginState: 0,
      avatarUrl: avatar1,
    },
    currentChatList: [
      {
        _id: "6524efd7a5ba638242194770",
        fromId: "651d07d4c41cd8e4cf40cae6",
        toId: "651d06076547df21296c73a0",
        content: "小明你好,我是小红",
        msgType: 0,
        chatType: 0,
        isDeleted: 0,
        createTime: "2023-10-10T06:31:49.071Z",
        updateTime: "2023-10-10T06:31:49.071Z",
      },
      {
        _id: "6524efd7a5ba638242194771",
        fromId: "651d07d4c41cd8e4cf40cae6",
        toId: "651d06076547df21296c73a0",
        content: "小明你好,我是小红1111",
        msgType: 0,
        chatType: 0,
        isDeleted: 0,
        createTime: "2023-10-10T06:32:49.071Z",
        updateTime: "2023-10-10T06:32:49.071Z",
      },
    ],
  },
];

const groupChatList = [
  {
    groupInfo: {
      groupId: "a324c920-6747-11ee-8f2b-7f7024d473f5",
      groupName: "小明的群聊",
      creatorId: "651d06076547df21296c73a0",
      avatarUrl: "",
      createTime: "2023-10-06T06:35:08.059Z",
      memberList: [
        {
          _id: "651d07d4c41cd8e4cf40cae6",
          username: "xiaohong",
          realName: "小红",
          avatarUrl: "",
          groupRole: 0,
          role: 0,
          loginState: 1,
          status: 0,
          isDeleted: 0,
          createTime: "2023-10-04T06:35:08.059Z",
          updateTime: "2023-10-04T06:35:08.059Z",
          __v: 0,
        },
      ],
    },
    currentChatList: [
      {
        _id: "6524efd7a5ba638242194770",
        realName: "小明",
        fromId: "651d06076547df21296c73a0",
        toGroupId: "a324c920-6747-11ee-8f2b-7f7024d473f5",
        content: "大家,我是小明",
        msgType: 0,
        chatType: 1,
        isDeleted: 0,
        createTime: "2023-10-10T06:31:49.071Z",
        updateTime: "2023-10-10T06:31:49.071Z",
      },
      {
        _id: "6524efd7a5ba638242194771",
        realName: "小明",
        fromId: "651d06076547df21296c73a0",
        toGroupId: "a324c920-6747-11ee-8f2b-7f7024d473f5",
        content: "大家,我是小明1111",
        msgType: 0,
        chatType: 1,
        isDeleted: 0,
        createTime: "2023-10-10T06:31:49.071Z",
        updateTime: "2023-10-10T06:31:49.071Z",
      },
    ],
  },
];

export const getRecentMessageList = () => {
  return [
    {
      id: 1,
      senderId: 2,
      name: "小红",
      avatarURL: avatar1,
      type: 0,
      lastTime: "23/10/2",
      lastContent: "你好，我是小红",
    },
    {
      id: 2,
      senderId: 3,
      name: "小蓝",
      avatarURL: avatar2,
      type: 0,
      lastTime: "23/10/2",
      lastContent: "你好，我是小蓝",
    },
    {
      id: 3,
      senderId: 5,
      name: "小明、小蓝群聊",
      avatarURL: avatar3,
      type: 1,
      lastTime: "23/10/2",
      lastContent: "你们好，我是新来的",
    },
  ];
};

// export const getRecentMessageList = () => {
//     return [
//         {
//             "senderInfo": {
//                 "_id": "651d06076547df21296c73a0",
//                 "username": "xiaoming",
//                 "password": "1234567",
//                 "realName": "小明",
//                 "avatarUrl": "https://img2.baidu.com/it/u=181751546,261122101&fm=253&app=138&size=w931&n=0&f=JPEG&fmt=auto?sec=1696438800&t=f63ab94f8c7f1daac1992488f65ca00a",
//                 "socketId": "R8u8vFUqis5M6BgoAAAE",
//                 "role": 0,
//                 "loginState": 0,
//                 "status": 0,
//                 "isDeleted": 0,
//                 "createTime": "2023-10-04T06:27:23.564Z",
//                 "updateTime": "2023-10-04T06:27:23.564Z",
//                 "__v": 0
//             },
//             "msgList": [{
//                 "_id": "651d255b0471e86895f2fc33",
//                 "fromId": "651d06076547df21296c73a0",
//                 "toId": "651d07d4c41cd8e4cf40cae6",
//                 "content": "小红你好，我是小明",
//                 "type": 0,
//                 "status": 0,
//                 "createTime": "2023-10-04T08:41:57.194Z",
//                 "updateTime": "2023-10-04T08:41:57.194Z",
//                 "__v": 0
//             }],
//             "unread": 1
//         },
//         {
//             "senderInfo": {
//                 "_id": "651d06076547df21296c73a0",
//                 "username": "xiaoming",
//                 "password": "1234567",
//                 "realName": "小明",
//                 "avatarUrl": "https://img2.baidu.com/it/u=181751546,261122101&fm=253&app=138&size=w931&n=0&f=JPEG&fmt=auto?sec=1696438800&t=f63ab94f8c7f1daac1992488f65ca00a",
//                 "socketId": "R8u8vFUqis5M6BgoAAAE",
//                 "role": 0,
//                 "loginState": 0,
//                 "status": 0,
//                 "isDeleted": 0,
//                 "createTime": "2023-10-04T06:27:23.564Z",
//                 "updateTime": "2023-10-04T06:27:23.564Z",
//                 "__v": 0
//             },
//             "msgList": [{
//                 "_id": "651d255b0471e86895f2fc33",
//                 "fromId": "651d06076547df21296c73a0",
//                 "toId": "651d07d4c41cd8e4cf40cae6",
//                 "content": "小红你好，我是小明",
//                 "type": 0,
//                 "status": 0,
//                 "createTime": "2023-10-04T08:41:57.194Z",
//                 "updateTime": "2023-10-04T08:41:57.194Z",
//                 "__v": 0
//             }],
//             "unread": 2
//         }
//     ]
// }

export const getMessageRecordList = (chatId: number, type: number) => {
  let data;
  // 私聊
  if (type === 0) {
    // 小红
    if (chatId === 2) {
      data = [
        {
          id: 1,
          senderId: 2,
          name: "小红",
          // 区分文字、语音、图片、文件
          contentType: 0,
          // 区分群聊、单聊
          msgType: 0,
          avatarURL: avatar1,
          createTime: "23/10/2 19:00:00",
          content: "你好，我是小红",
        },
        {
          id: 2,
          senderId: 2,
          name: "小红",
          // 区分文字、语音、图片、文件
          contentType: 1,
          // 区分群聊、单聊
          msgType: 0,
          avatarURL: avatar1,
          createTime: "23/10/2 19:00:00",
          content: avatar2,
        },
        {
          id: 3,
          senderId: 1,
          // 区分文字、语音、图片、文件
          contentType: 0,
          // 区分群聊、单聊
          msgType: 0,
          name: "小明",
          avatarURL: avatar3,
          createTime: "23/10/2 19:01:00",
          content: "你好你好，我是小明",
        },
        {
          id: 4,
          senderId: 2,
          name: "小红",
          // 区分文字、语音、图片、文件
          contentType: 2,
          // 区分群聊、单聊
          msgType: 0,
          avatarURL: avatar1,
          createTime: "23/10/2 19:00:00",
          content: avatar2,
        },
        {
          id: 5,
          senderId: 2,
          name: "小红",
          // 区分文字、语音、图片、文件
          contentType: 3,
          // 区分群聊、单聊
          msgType: 0,
          avatarURL: avatar1,
          createTime: "23/10/2 19:00:00",
          content: avatar2,
        },
      ];
    }
    // 小蓝
    else {
      data = [
        {
          id: 1,
          senderId: 3,
          name: "小蓝",
          // 区分文字、语音、图片、文件
          contentType: 0,
          // 区分群聊、单聊
          msgType: 0,
          avatarURL: avatar2,
          createTime: "23/10/2 19:00:00",
          content: "你好，我是小蓝",
        },
        {
          id: 2,
          senderId: 3,
          name: "小蓝",
          // 区分文字、语音、图片、文件
          contentType: 0,
          // 区分单聊、群聊
          msgType: 0,
          avatarURL: avatar2,
          createTime: "23/10/2 19:00:00",
          content: "你好，我是小蓝",
        },
        {
          id: 3,
          senderId: 1,
          name: "小明",
          // 区分文字、语音、图片、文件
          contentType: 0,
          // 区分单聊、群聊
          msgType: 0,
          avatarURL: avatar3,
          createTime: "23/10/2 19:01:00",
          content: "你好你好，我是小明",
        },
      ];
    }
  } else {
    // 群聊
    data = [
      {
        id: 1,
        senderId: 3,
        name: "小蓝",
        // 区分文字、语音、图片、文件
        contentType: 0,
        // 区分单聊、群聊
        msgType: 1,
        avatarURL: avatar2,
        createTime: "23/10/2 19:00:00",
        content: "你好，我是小蓝",
      },
      {
        id: 2,
        senderId: 2,
        name: "小红",
        // 区分文字、语音、图片、文件
        contentType: 0,
        // 区分单聊、群聊
        msgType: 1,
        avatarURL: avatar1,
        createTime: "23/10/2 19:00:00",
        content: "你好，我是小红",
      },
      {
        id: 3,
        senderId: 1,
        name: "小明",
        // 区分文字、语音、图片、文件
        contentType: 0,
        // 区分单聊、群聊
        msgType: 1,
        avatarURL: avatar3,
        createTime: "23/10/2 19:01:00",
        content: "你好你好，我是小明",
      },
    ];
  }
  return data;
};

export const getChatPageList = () => chatPageList;
export const getPrivateChatList = () => privateChatList;
export const getGroupChatList = () => groupChatList;

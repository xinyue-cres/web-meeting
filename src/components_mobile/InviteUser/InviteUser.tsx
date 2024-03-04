import React, { useEffect, useState } from "react";
import type { FC } from "react";
import { Tree, Modal, Input, Divider, List, Avatar } from "antd";
import type { DataNode, TreeProps } from "antd/es/tree";
import styles from "./InviteUser.module.scss";
import { getUserContactListService } from "@/api/user";
import MeetingPanel from "@/components/MeetingPanel/MeetingPanel";
import { createPortal } from "react-dom";
import { inviteGroupSocket, inviteMeetingSocket } from "@/utils/socket";

type PropsType = {
  inviteType: number;
  setShowInviteUser: (v: boolean) => void;
};

//     // 顶级节点
//     if (children) {
//       treeNode = {
//         key,
//         title,
//         checkable: false,
//         children: convertUserListToTreeData(children),
//       };
//     } else {
//       treeNode = {
//         key,
//         title: (
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               width: "100px",
//             }}
//           >
//             <img
//               src={Avatar}
//               alt=""
//               style={{
//                 width: "30px",
//                 height: "30px",
//                 borderRadius: "50%",
//                 marginRight: "5px",
//               }}
//             />
//             {title}
//           </div>
//         ),
//       };
//     }
//     return treeNode;
//   });
// };

// const userList = [
//   {
//     id: 1,
//     title: "最近联系人",
//     children: [
//       {
//         id: 4,
//         title: "小明",
//       },
//       {
//         id: 5,
//         title: "小红",
//       },
//     ],
//   },
//   {
//     id: 2,
//     title: "好友",
//     children: [
//       {
//         id: 3,
//         title: "小明",
//       },
//     ],
//   },
// ];
// const treeData = convertUserListToTreeData(userList);

// const treeData = [
//   {
//     name: '我的好友',
//     _id: '0-0',
//     checkable: false,
//     children: [
//       {
//         name: getUserContent('小明'),
//         _id: '0-0-0',
//       },
//       {
//         name: getUserContent('小红'),
//         _id: '0-0-1',
//       },
//       {
//         name: getUserContent('小蓝'),
//         _id: '0-0-2',
//         disabled: true
//       },
//     ],
//   },
// ];
const InviteUser: FC<PropsType> = (props) => {
  const [chosenUserList, setChosenUserList] = useState([]);
  const { setShowInviteUser, inviteType } = props;
  const [showMeetingPanel, setShowMeetingPanel] = useState(true);
  const [treeData, setTreeData] = useState([] as any);
  const [checkedKeys, setCheckedKeys] = useState([] as any);

  const getUserContent = (
    name: string,
    avatarUrl: string,
    loginState: number
  ) => {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          width: "100px",
          filter: `${loginState === 0 ? "grayScale(1)" : ""}`,
        }}
      >
        {/* <img
          src={avatarUrl}
          alt=""
          style={{
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            marginRight: "5px",
          }}
        /> */}
        <Avatar
          style={{
            backgroundColor: "#fde3cf",
            color: "#f56a00",
            marginRight: "5px",
          }}
        >
          {name?.slice(0, 2) || "R"}
        </Avatar>
        {name}
      </div>
    );
  };
  const getTreeData = (contactList: any[]) => {
    let treeData = [
      {
        name: "我的好友",
        _id: "0-0",
        checkable: false,
        children: [],
      },
    ] as any[];
    for (const contact of contactList) {
      treeData[0].children.push({
        _id: contact._id,
        name: getUserContent(
          contact.realName,
          contact.avatarUrl,
          contact.loginState
        ),
        disabled: !contact.loginState,
      });
    }

    // 将离线用户排在后面
    treeData[0].children.sort((a, b) => {
      if (a.disabled && !b.disabled) {
        return 1;
      }
      if (!a.disabled && b.disabled) {
        return -1;
      }
      return 0;
    });
    return treeData;
  };
  useEffect(() => {
    getUserContactListService().then((res) => {
      setTreeData(getTreeData(res.contactList));
    });
  }, []);

  const onSelect: TreeProps["onSelect"] = (selectedKeys, info) => {
    console.log("selected", selectedKeys, info);
  };

  const onCheck: TreeProps["onCheck"] = (cks, info) => {
    setCheckedKeys(cks);
    // 更新选中用户信息
    const result = [] as any;
    for (const id of cks as any[]) {
      const res = treeData[0].children.filter((item) => item._id === id);
      if (res) result.push(...res);
    }
    setChosenUserList(result);
  };

  const inviteGroupChat = () => {
    inviteGroupSocket(checkedKeys);
  };

  const inviteMeeting = () => {
    setShowMeetingPanel(true);
    inviteMeetingSocket(checkedKeys);
  };
  const handleInvite = () => {
    switch (inviteType) {
      // 邀请群聊
      case 0:
        inviteGroupChat();
        break;
      case 1:
        inviteMeeting();
        break;
    }
    setShowInviteUser(false);
  };

  const handleCancel = () => {
    setShowInviteUser(false);
  };

  const title = `邀请${inviteType === 0 ? "群聊" : "会议"}`;
  const fieldNames = { title: "name", key: "_id", children: "children" };
  return (
    <div>
      <Modal
        width={"100%"}
        title={title}
        open={true}
        onOk={handleInvite}
        onCancel={handleCancel}
      >
        <div className={styles["invite-user"]}>
          <div className={styles.left}>
            {/* <Input.Search style={{ marginBottom: 8 }} placeholder="Search" /> */}
            {/* <div
              style={{ display: "flex", height: "40px", alignItems: "center" }}
            >
              <span>群聊名称：</span>
              <Input
                style={{ flex: 1 }}
                size="small"
                placeholder="请输入群聊名称"
              />
            </div> */}
            <Tree
              checkable
              checkedKeys={checkedKeys}
              onSelect={onSelect}
              onCheck={onCheck}
              fieldNames={fieldNames}
              treeData={treeData as any}
              multiple
              blockNode
            />
          </div>
          <Divider type="vertical" style={{ height: "500px" }} />
          <div className={styles.right}>
            <h3
              style={{ textAlign: "right" }}
            >{`已选择${chosenUserList.length}人`}</h3>
            <ul>
              {chosenUserList.map((item: any) => {
                return <li key={item._id}>{item.name}</li>;
              })}
            </ul>
          </div>
        </div>
      </Modal>

      {/* {showMeetingPanel &&
        createPortal(
          <MeetingPanel />,
          document.querySelector("#root") as Element
        )} */}
    </div>
  );
};

export default InviteUser;

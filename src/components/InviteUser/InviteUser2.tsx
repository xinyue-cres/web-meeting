import React, { useState } from "react";
import type { FC } from "react";
import { Tree, Modal, Input, Divider, List } from "antd";
import type { DataNode, TreeProps } from "antd/es/tree";
import Avatar from "../../assets/img/avatar.jpg";
import styles from "./InviteUser.module.scss";

const convertUserListToTreeData = (data: any): DataNode[] => {
  return data.map((item: any) => {
    const { id: key, title, children } = item;
    let treeNode = {};
    // 顶级节点
    if (children) {
      treeNode = {
        key,
        title,
        checkable: false,
        children: convertUserListToTreeData(children),
      };
    } else {
      treeNode = {
        key,
        title: (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              width: "100px",
            }}
          >
            <img
              src={Avatar}
              alt=""
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "50%",
                marginRight: "5px",
              }}
            />
            {title}
          </div>
        ),
      };
    }
    return treeNode;
  });
};

const userList = [
  {
    id: 1,
    title: "最近联系人",
    children: [
      {
        id: 4,
        title: "小明",
      },
      {
        id: 5,
        title: "小红",
      },
    ],
  },
  {
    id: 2,
    title: "好友",
    children: [
      {
        id: 3,
        title: "小明",
      },
    ],
  },
];
const treeData = convertUserListToTreeData(userList);

type PropsType = {
  setShowInviteUser: (v: boolean) => void
}
const InviteUser: FC<PropsType> = (props) => {
  const [chosenUserList, setChosenUserList] = useState([]);
  const {setShowInviteUser} = props
  const onSelect: TreeProps["onSelect"] = (selectedKeys, info) => {
    console.log("selected", selectedKeys, info);
  };

  const onCheck: TreeProps["onCheck"] = (checkedKeys, info) => {
    console.log("onCheck", checkedKeys, info.node);
    setChosenUserList(checkedKeys as any);
  };

  const handleOk = () => {
    setShowInviteUser(false)
    // TODO: 向选中者广播
  };

  const handleCancel = () => {
    setShowInviteUser(false)
  };

  return (
    <Modal
      width={"50%"}
      title="邀请会议"
      open={true}
      onOk={handleOk}
      onCancel={handleCancel}
    >
      <div className={styles["invite-user"]}>
        <div className={styles.left}>
          {/* <Input.Search style={{ marginBottom: 8 }} placeholder="Search" /> */}
          <Tree
            checkable
            onSelect={onSelect}
            onCheck={onCheck}
            treeData={treeData}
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
              return <li>{item}</li>;
            })}
          </ul>
        </div>
      </div>
    </Modal>
  );
};

export default InviteUser;

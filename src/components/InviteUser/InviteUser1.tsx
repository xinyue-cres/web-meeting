import React, { useState } from "react";
import type { FC } from "react";
import { Checkbox, Modal, Input, Divider } from "antd";
import type { CheckboxValueType } from "antd/es/checkbox/Group";
import Avatar from "../../assets/img/avatar.jpg";
import styles from "./InviteUser.module.scss";
import type { CollapseProps } from "antd";
import { Collapse } from "antd";

const onChange1 = (checkedValues: any) => {
  console.log("choose", checkedValues);
};

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`;

const plainOptions = ["小明", "小红", "小蓝"];
const options = [
  { label: "小明", value: "Apple" },
  { label: "小红", value: "Pear" },
  { label: "小蓝", value: "Orange" },
];
const items: CollapseProps["items"] = [
  {
    key: "1",
    label: "最近联系人",
    children: (
      <Checkbox.Group
        options={plainOptions}
        defaultValue={["Apple"]}
        onChange={onChange1}
      />
    ),
  },
  {
    key: "2",
    label: "好友",
    children: (
      <Checkbox.Group
        options={plainOptions}
        defaultValue={["Apple"]}
        onChange={onChange1}
      />
    ),
  },
];
const InviteUser: FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [chosenUserList, setChosenUserList] = useState([]);
  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const onChange = (checkedValues: CheckboxValueType[]) => {
    console.log("checked = ", checkedValues);
  };

  return (
    <Modal
      title="邀请会议"
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
    >
      <div className={styles["invite-user"]}>
        <div className={styles.left}>
          <Input.Search style={{ marginBottom: 8 }} placeholder="Search" />

          <Collapse
            ghost
            items={items}
            defaultActiveKey={["1"]}
            onChange={onChange1}
            style={{ height: "500px" }}
          />
        </div>
        <Divider type="vertical" style={{ height: "500px" }} />
        <div className={styles.right}></div>
      </div>
    </Modal>
  );
};

export default InviteUser;

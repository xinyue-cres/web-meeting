import React, { useState, type FC } from "react";
import {
  SearchOutlined,
  PlusCircleOutlined,
  UserOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import styles from "./Search.module.scss";
import { Input, Dropdown, Menu, Avatar, Badge, } from "antd";
import type { MenuProps } from "antd";
import InviteUser from "../InviteUser/InviteUser";
import { all } from "axios";

const Search: FC = () => {
  const [showInviteUser, setShowInviteUser] = useState(false);
  const [inviteType, setInviteType] = useState(0);

  // type-0 邀请群聊 type-1 邀请会议
  const handleInviteUser = (type) => {
    setInviteType(type);
    setShowInviteUser(true);
  };

  const items: MenuProps["items"] = [
    // {
    //   key: "1",
    //   label: "邀请群聊",
    //   icon: <UserOutlined />,
    //   onClick: () => handleInviteUser(0),
    // },
    {
      key: "2",
      label: "邀请会议",
      icon: <BarChartOutlined />,
      onClick: () => handleInviteUser(1),
    },
  ];
  return (
    <>
      <div className={styles.icon}>
        {/* 这一块移动到搜索栏左边 */}
        <Badge size="default" status="success" dot offset={[-5, 30]}>
          {/*<img src={Avatar} alt="" />*/}
          {/* <img src={localStorage.getItem("avatar") ?? Avatar} /> */}
          <Avatar className={styles.icon_word}>
            {localStorage.getItem("username")?.slice(0, 2) || "A"}
          </Avatar>
        </Badge>
      </div>
      <Input
        size="middle"
        placeholder="搜索"
        prefix={<SearchOutlined />}
        className={styles.search}
      />
      <Dropdown
        menu={{ items }}
        placement="bottom"
        trigger={["click"]}
        overlayStyle={{ marginTop: 15 }}
      >
        <PlusCircleOutlined style={{ marginLeft: 10 }} />
      </Dropdown>
      {/* showInviteUser控制是否展示邀请会议/群聊 */}
      {showInviteUser && (
        <InviteUser
          setShowInviteUser={setShowInviteUser}
          inviteType={inviteType}
        />
      )}
    </>
  );
};
export default Search;

import React, { useState, type FC } from "react";
import {
  SearchOutlined,
  PlusCircleOutlined,
  UserOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import { Input, Dropdown, Menu } from "antd";
import type { MenuProps } from "antd";
import InviteUser from "../InviteUser/InviteUser";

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
      <Input
        size="small"
        placeholder="搜索"
        prefix={<SearchOutlined />}
        style={{ fontSize: 12, padding: 3 }}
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

import { FC, useEffect, useState } from "react";
import { Button, Modal, Table, Tag, Drawer, Tree, ConfigProvider } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { DataNode } from "antd/es/tree";

import styles from "./ImportContact.module.scss";

import {
  getCurrentUserContactList,
  getUserList,
  importUserContactList,
} from "@/api/user";

interface IProps {
  isShow: boolean;
  setIsShow: (v: boolean) => void;
}
interface DataType {
  _id: string;
  username: string;
  realName: string;
  role: Number;
  loginState: Number;
}

const ImportContact: FC<IProps> = (props) => {
  const { isShow, setIsShow } = props;
  const [showDrawer, setShowDrawer] = useState(false);
  const [userList, setUserList] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<{
    id?: string;
    realName?: string;
    username?: string;
  }>({});
  const [userTreeData, setUserTreeData] = useState<any>([]);
  const [checkedKeys, setCheckedKeys] = useState<string[]>([]);
  const initSelectedKeys = (res) => {
    const temp: string[] = [];
    res.forEach((item) => {
      if (item.isFriend) temp.push(item._id);
    });
    setCheckedKeys(temp);
  };
  const onCheck = (v) => {
    setCheckedKeys(v);
  };
  const modifyContactList = () => {
    console.log(checkedKeys);
    if (currentUser.id) {
      importUserContactList(currentUser.id, checkedKeys);
    }
  };
  const openDrawer = (id: string, realName: string, username: string) => {
    setCurrentUser({
      id,
      realName,
      username,
    });
    getCurrentUserContactList(id).then((res) => {
      setUserTreeData(res);
      initSelectedKeys(res);
    });
    setShowDrawer(true);
  };
  const closeDrawer = () => {
    setShowDrawer(false);
  };

  const columns: ColumnsType<DataType> = [
    {
      title: "用户名",
      dataIndex: "username",
      key: "name",
      align: "center",
      render: (text) => <a>{text}</a>,
    },
    {
      title: "真实姓名",
      dataIndex: "realName",
      align: "center",
      key: "realName",
      render: (_, { username, realName }) => (realName ? realName : username),
    },
    {
      title: "角色",
      dataIndex: "role",
      align: "center",
      key: "role",
      render: (_, { role }) => {
        if (role === 0) return <Tag color="orange">普通用户</Tag>;
        else if (role === 1) return <Tag color="blue">高级用户</Tag>;
        return <Tag color="red">管理员</Tag>;
      },
    },
    {
      title: "登录状态",
      dataIndex: "loginState",
      align: "center",
      key: "loginState",
      render: (_, { loginState }) => {
        if (loginState === 0) return <Tag color="gray">离线</Tag>;
        return <Tag color="green">在线</Tag>;
      },
    },
    {
      title: "操作",
      key: "action",
      align: "center",
      render: (_, { _id, realName, username }) => (
        <Button
          type="primary"
          size="small"
          onClick={() => openDrawer(_id, realName, username)}
        >
          导入
        </Button>
      ),
    },
  ];
  useEffect(() => {
    if (isShow) {
      getUserList().then((res) => {
        setUserList(res as any);
      });
    }
  }, [isShow]);

  const showModal = () => {
    setIsShow(true);
  };

  const handleOk = () => {
    setIsShow(false);
  };

  const handleCancel = () => {
    setIsShow(false);
  };
  return (
    <>
      <Modal
        title="导入联系人"
        open={isShow}
        onOk={handleOk}
        onCancel={handleCancel}
        width={"100%"}
        maskClosable={false}
        style={{ maxHeight: "700px", overflow: "hidden" }}
      >
        <ConfigProvider
          theme={{
            components: {
              Table: {
                padding: 0
              },
            },
          }}//修改了表格内部padding
        >
          <Table
            // size="middle"
            rowKey="_id"
            columns={columns}
            dataSource={userList}
            scroll={{ x: 300, y: 400 }}
          />
        </ConfigProvider>
        
      </Modal>
      
      <Drawer
        title={`联系人列表-${
          (currentUser && currentUser.realName) || currentUser.username
        }`}
        placement="right"
        onClose={closeDrawer}
        open={showDrawer}
      >
        <div style={{ maxHeight: "800px", overflow: "auto" }}>
          <Tree
            style={{fontSize: "2.3vh"}}
            checkedKeys={checkedKeys}
            checkable
            onCheck={onCheck}
            treeData={userTreeData}
            fieldNames={{
              key: "_id",
              title: "username",
            }}
          />
        </div>
        <div style={{ textAlign: "right" }}>
          <Button
            type="primary"
            style={{ marginTop: "10px" }}
            onClick={modifyContactList}
          >
            修改联系人
          </Button>
        </div>
      </Drawer>
    </>
  );
};

export default ImportContact;

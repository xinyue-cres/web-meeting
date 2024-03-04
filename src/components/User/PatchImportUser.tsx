import React, { useState } from "react";
import { Button, Input, Modal, Table } from "antd";
import { read, writeFileXLSX, utils } from "xlsx";
import { prepareRegister } from "@/utils/keyManage";
import { userRegisterService } from "@/api/user";

interface ICsvInfo {
  username: string;
  password: string;
  groupId: string;
  friendList: string[];
}
const PatchImportUser: React.FC = (props) => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [csvData, setCsvData] = useState<ICsvInfo[]>([]);
  const columns = [
    {
      title: "用户名",
      dataIndex: "username",
      key: "username",
      render: (text, record) => (
        <div style={{ wordWrap: "break-word", wordBreak: "break-word" }}>
          {text}
        </div>
      ),
    },
    {
      title: "密码",
      dataIndex: "password",
      key: "password",
    },
    {
      title: "组标识",
      dataIndex: "groupId",
      key: "groupId",
      render: (text, record) => (
        <div style={{ wordWrap: "break-word", wordBreak: "break-word" }}>
          {text}
        </div>
      ),
    },
    {
      title: "好友列表",
      dataIndex: "friendList",
      key: "friendList",
      render: (text, record) => (
        <div style={{ wordWrap: "break-word", wordBreak: "break-word" }}>
          {text}
        </div>
      ),
    },
  ];
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const transformData = async (file): Promise<ICsvInfo[]> => {
    if (!file) return [];
    const data = await file.arrayBuffer();
    const wb = read(data);
    const ws = wb.Sheets.Sheet1;
    return utils.sheet_to_json(ws) as ICsvInfo[];
  };
  const handleChooseFile = async (e) => {
    const file = e.target.files[0];
    const jsonData = await transformData(file);
    setCsvData(
      jsonData.map((item, index) => {
        return {
          key: index + "",
          ...item,
        };
      })
    );
  };

  const handleImportUser = () => {
    console.log(csvData);
    const userRegisterList: any[] = [];
    const groupMap = new Map<string, Set<string>>();
    const userSet = new Set<string>();
    csvData.forEach(async (item) => {
      const { username, password, groupId, friendList } = item;
      if (userSet.has(username)) return;
      userSet.add(username);
      console.log(username, password);
      if (username && password) {
        const obj = await prepareRegister(username, password);
        userRegisterList.push({
          username,
          realName: username,
          ...obj,
        });
        const set = groupMap.get(groupId);
        if (set) {
          set.add(username);
        } else {
          groupMap.set(groupId, new Set(username));
        }
      }
    });
    console.log(userRegisterList, groupMap);
  };
  return (
    <>
      <Modal
        title="批量导入联系人"
        open={isModalOpen}
        onOk={handleImportUser}
        onCancel={handleCancel}
        footer={[
          <Button key="submit" type="primary" onClick={handleImportUser}>
            确认导入
          </Button>,
          <Button key="back" onClick={handleCancel}>
            返回
          </Button>,
        ]}
        style={{ maxHeight: "600px", overflow: "hidden" }}
      >
        <Input type="file" onChange={handleChooseFile}></Input>
        <Table
          columns={columns}
          dataSource={csvData}
          pagination={false}
          scroll={{ x: 300, y: 400 }}
          style={{ marginTop: "10px" }}
        />
      </Modal>
    </>
  );
};

export default PatchImportUser;

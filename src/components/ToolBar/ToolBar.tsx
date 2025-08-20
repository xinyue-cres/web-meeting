import React, { useState, type FC, useEffect, useRef } from "react";
import styles from "./ToolBar.module.scss";
import { Avatar } from "antd";
import {
    MessageFilled,
    UsergroupAddOutlined,
    VideoCameraAddOutlined,
    UnorderedListOutlined,
    LoginOutlined,
    EditOutlined,
    SettingOutlined,
    ContactsOutlined,
} from "@ant-design/icons";
import {
    Badge,
    Button,
    Modal,
    Popover,
    Form,
    Input,
    type FormInstance,
    message,
} from "antd";
import { useNavigate } from "react-router-dom";
import { userLogoutService, userRegisterService } from "@/api/user";
import { useSelector } from "react-redux";
import { clearSetting, setCurrentToolIndex } from "@/store/modules/setting";
import { useAppDispatch } from "@/store";
import { clearMessageList, setCurrentChatInfo } from "@/store/modules/message";
import { closeSocket } from "@/utils/socket";
import { prepareRegister } from "@/utils/keyManage";
import PatchImport from "../User/PatchImportUser";
import ImportContact from "../User/ImportContact";

const ToolBar: FC = () => {
    const nav = useNavigate();
    // const toolList = ["message", "user", "meeting"];
    const toolList = ["message", "user"];
    const [showConfig, setShowConfig] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [showRegisterSingleModal, setShowRegisterSingleModal] = useState(false);
    const [showPatchImportUserModal, setShowPatchImportUserModal] =
        useState(false);
    const [showImportContact, setShowImportContact] = useState(false);
    const currentToolIndex = useSelector(
        (state: any) => state.setting.currentToolIndex
    );
    const dispatch = useAppDispatch();
    const formRef = useRef<FormInstance | null>(null);

    const logout = () => {
        userLogoutService()
            .then((res) => {
                localStorage.clear();
                dispatch(clearMessageList());
                dispatch(clearSetting());
                closeSocket();
            })
            .finally(() => {
                nav("/login");
            });
    };

    const handleChange = (index: number) => {
        dispatch(setCurrentToolIndex(index));
    };

    const handleToggleConfig = () => {
        setShowConfig(!showConfig);
    };

    // 创建新用户
    const handleUserRegister = () => {
        const { username, password, confirmPassword, realName } =
            formRef.current!.getFieldsValue();
        formRef
            .current!.validateFields()
            .then(async () => {
                const obj = await prepareRegister(username, password);
                console.log({
                    username,
                    realName,
                    ...obj,
                });
                await userRegisterService({
                    username,
                    realName,
                    ...obj,
                });
            })
            .catch((e) => { });
    };
    const handleCancelUserRegister = () => {
        setShowRegisterSingleModal(false);
    };
    const userRegisterSingleModal = (
        <Modal
            title="创建用户"
            width={500}
            maskClosable={false}
            open={showRegisterSingleModal}
            onOk={handleUserRegister}
            onCancel={handleCancelUserRegister}
        >
            <Form
                name="basic"
                labelCol={{ span: 5 }}
                style={{ maxWidth: "90%" }}
                autoComplete="off"
                labelAlign="left"
                ref={formRef}
            >
                <Form.Item
                    label="用户名"
                    name="username"
                    rules={[{ required: true, message: "请输入用户名" }]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="真实姓名"
                    name="realName"
                    rules={[{ required: true, message: "请输入真实姓名" }]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="密码"
                    name="password"
                    rules={[{ required: true, message: "请输入密码" }]}
                >
                    <Input.Password />
                </Form.Item>

                <Form.Item
                    label="确认密码"
                    name="confirmPassword"
                    rules={[
                        { required: true, message: "请确认密码" },
                        ({ getFieldValue }) => ({
                            validator(_, value) {
                                if (!value || getFieldValue("password") === value) {
                                    return Promise.resolve();
                                }
                                return Promise.reject(new Error("两次输入的密码不匹配!"));
                            },
                        }),
                    ]}
                >
                    <Input.Password />
                </Form.Item>
            </Form>
        </Modal>
    );
    const handleOpenRegisterUser = () => {
        setShowRegisterSingleModal(true);
    };

    const handleOpenPatchImportUser = () => {
        setShowPatchImportUserModal(true);
    };
    const handleOpenImportUser = () => {
        setShowImportContact(true);
    };
    const isAdmin = localStorage.getItem("role") === "2";
    const content = (
        <div className={styles.content}>
            {isAdmin && (
                <>
                    <div className={styles["icon-box"]} onClick={handleOpenRegisterUser}>
                        <ContactsOutlined style={{ marginRight: "8px" }} />
                        创建用户
                    </div>
                    <div className={styles["icon-box"]} onClick={handleOpenImportUser}>
                        <ContactsOutlined style={{ marginRight: "8px" }} />
                        导入联系人
                    </div>
                </>
            )}

            {/* <div className={styles["icon-box"]} onClick={handleOpenPatchImportUser}>
        <ContactsOutlined style={{ marginRight: "8px" }} />
        批量导入用户
      </div>
      <div className={styles["icon-box"]}>
        <SettingOutlined style={{ marginRight: "8px" }} />
        分配角色
      </div>
      <div className={styles["icon-box"]}>
        <EditOutlined style={{ marginRight: "8px" }} />
        修改密码
      </div> */}
            <div className={styles["icon-box"]} onClick={() => setShowModal(true)}>
                <LoginOutlined style={{ marginRight: "8px" }} />
                退出系统
            </div>
        </div>
    );

    return (
        <>
            <div className={styles["tool-bar"]}>
                <div className={styles.top}>
                    <Badge status="success" dot offset={[-5, 30]}>
                        {/*<img src={Avatar} alt="" />*/}
                        {/* <img src={localStorage.getItem("avatar") ?? Avatar} /> */}
                        <Avatar style={{ backgroundColor: "#1677ff" }}>
                            {localStorage.getItem("username")?.slice(0, 2) || "A"}
                        </Avatar>
                    </Badge>
                    {toolList.slice(0, 3).map((item, index) => {
                        return (
                            <div
                                className={`${styles["tool-bar-item"]} ${currentToolIndex === index ? styles["active"] : ""
                                    }`}
                                onClick={() => handleChange(index)}
                                key={item}
                            >
                                {item === "message" && (
                                    <MessageFilled style={{ fontSize: 20, color: "#1D89F6" }} />
                                )}
                                {item === "user" && (
                                    <UsergroupAddOutlined
                                        style={{ fontSize: 20, color: "#1D89F6" }}
                                    />
                                )}
                                {item === "meeting" && (
                                    <VideoCameraAddOutlined
                                        style={{ fontSize: 20, color: "#1D89F6" }}
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>
                <div className={styles.bottom}>
                    <Popover placement="rightBottom" content={content}>
                        <div
                            className={`${styles["tool-bar-item"]} ${showConfig ? styles["active"] : ""
                                }`}
                        // onClick={() => handleToggleConfig()}
                        >
                            <UnorderedListOutlined
                                style={{ fontSize: 20, color: "#1D89F6" }}
                            />
                        </div>
                    </Popover>
                </div>
            </div>
            <Modal
                title="确认"
                open={showModal}
                onOk={logout}
                onCancel={() => setShowModal(false)}
            >
                是否确定退出系统?
            </Modal>
            {showRegisterSingleModal && userRegisterSingleModal}
            {showPatchImportUserModal && <PatchImport />}
            <ImportContact
                isShow={showImportContact}
                setIsShow={setShowImportContact}
            />
        </>
    );
};
export default ToolBar;

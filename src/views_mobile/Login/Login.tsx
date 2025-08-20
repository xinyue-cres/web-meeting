import React, { type FC, memo, useEffect } from "react";
import styles from "./Login.module.scss";
import loginBg from "../../assets/img/login-bg.jpg";
import loginBg2 from "../../assets/img/login-bg2.jpg";
import { Typography, Button, Checkbox, Form, Input, message } from "antd";
import { ChromeOutlined, LockOutlined, UserOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { userLoginService } from "../../api/user";
import { useAppDispatch } from "@/hooks/useRedux";
import { userLoginAction } from "@/store/modules/user";
import { loginInitKey } from "@/utils/keyManage";
const { Title } = Typography;

interface ILoginInfo {
  username: string;
  password: string;
  remember?: string;
}

const Login: FC = memo(() => {
  const nav = useNavigate();
  const dispatch = useAppDispatch();
  const handleLogin = async (value: ILoginInfo) => {
    const { username, password } = value;
    try {
      await dispatch(userLoginAction({ username, password })).unwrap();
      await loginInitKey(username, password);
      nav("/home");
    } catch (err) {
      console.log(err);
    }
  };
  // useEffect(() => {
  //   if (localStorage.getItem("token")) {
  //     nav("/home");
  //   }
  // }, [nav]);

  const LoginContent = (
    <div className={styles.login}>
      {/* <div className={styles.left}>
        <img
          src={loginBg}
          style={{ width: "40%"}}
          alt=""
        />
      </div> */}
      <div className={styles.main}>
        <div className={styles.title}>
          <h2>
            <ChromeOutlined className={styles.logo} />
            Web-Meeting
          </h2>
        </div>
        <Form
          name="basic"
          initialValues={{}}
          style={{ minWidth: 300 }}
          onFinish={handleLogin}
        >
          <Form.Item<ILoginInfo>
            name="username"
            rules={[{ required: true, message: "请输入用户名" }]}
          >
            <Input
              placeholder="请输入用户名"
              prefix={<UserOutlined className="site-form-item-icon" />}
            />
          </Form.Item>

          <Form.Item<ILoginInfo>
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
          >
            <Input.Password
              placeholder="请输入密码"
              prefix={<LockOutlined className="site-form-item-icon" />}
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              登录
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
  
  //没有登录获得token就渲染Login页面
  return <div>{!localStorage.getItem("token") && LoginContent}</div>;
});

export default Login;

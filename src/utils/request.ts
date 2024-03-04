import { message } from "antd";
import axios from "axios";
import { baseURL } from "@/config";
const instance = axios.create({
  baseURL,
  timeout: 10 * 1000,
});

// 请求拦截器
instance.interceptors.request.use(
  (config) => {
    // 获取Token
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (err) => {
    return Promise.reject(err);
  }
);

// 响应拦截器
instance.interceptors.response.use(
  (res) => {
    const resData = (res.data || {}) as ResType;
    const { code, data = {}, msg } = resData;
    if (code === 4003) {
      message.error("token失效,请重新登录");
      localStorage.removeItem("token");
      window.location.href = "/login";
    } else if (code !== 2000) {
      if (msg) message.error(msg);
    } else {
      if (msg) message.success(msg);
    }
    return data as any;
  },
  (err) => {
    message.error("未知错误");
  }
);

export type ResType = {
  code: number;
  data?: ResDataType;
  msg?: string;
};
// 索引签名 对象中存在string类型的key即可
export type ResDataType = {
  [key: string]: any;
};
export default instance;

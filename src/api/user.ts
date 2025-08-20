import request from "../utils/request";
import type { ResDataType } from "../utils/request";

import { LOGIN_PATHNAME, REGISTER_PATHNAME } from "@/router";
interface IUserRegisterInfo {
  username: string;
  password: string;
  realName: string;
  masterKey: string;
  privateKey: string;
  publicKey: string;
}
// 注册（传递主密钥+私钥密文 以及 公钥）
export async function userRegisterService(
  userRegisterInfo: IUserRegisterInfo
): Promise<ResDataType> {
  return request.post(REGISTER_PATHNAME, userRegisterInfo);
}

// 登录
export async function userLoginService(
  username: string,
  password: string
): Promise<ResDataType> {
  return request.post(LOGIN_PATHNAME, { username, password }) as ResDataType;
}

export async function userLogoutService(): Promise<ResDataType> {
  return request.post("/user/logout") as ResDataType;
}

// export async function isUserOnlineService(): Promise<ResDataType> {
//   return request.get("/user/online") as ResDataType;
// }

// 获取用户信息
export async function getUserInfoService(): Promise<ResDataType> {
  const url = "/user/info";
  const data = (await request.get(url)) as ResDataType;
  return data;
}

export async function getUserContactListService(): Promise<ResDataType> {
  return request.get("/user/contact") as ResDataType;
}

export async function getUserList(): Promise<ResDataType> {
  return request.get("/admin/list") as ResDataType;
}

export async function getCurrentUserContactList(
  id: string
): Promise<ResDataType> {
  return request.get("/admin/current/contact", {
    params: { id },
  }) as ResDataType;
}

export async function importUserContactList(
  fromId: string,
  toIds: string[]
): Promise<ResDataType> {
  return request.post("/admin/contact", { fromId, toIds }) as ResDataType;
}

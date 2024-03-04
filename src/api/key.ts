import request from "../utils/request";
import type { ResDataType } from "../utils/request";

// 获取当前用户主密钥和私钥密文
export async function getOwnerKeyService(): Promise<ResDataType> {
  return request.get("/key/own") as ResDataType;
}

// 获取所有用户公钥信息
export async function getAllPublicKeyService(): Promise<ResDataType> {
  return request.get("/key/public/all") as ResDataType;
}

// 获取指定用户公钥信息
export async function getPublicKeyService(
  userId: string
): Promise<ResDataType> {
  return request.get("/key/public") as ResDataType;
}

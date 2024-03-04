import request, { type ResDataType } from "@/utils/request";

// 获取所有离线消息
export async function getAllOfflineMsgService(): Promise<ResDataType> {
  return request.get("/message/all") as ResDataType;
}

// 获取某人发送的离线消息
export async function getOfflineMsgByFromIdService(
  fromId: string
): Promise<ResDataType> {
  return request.get("/message/offline/single", {
    params: { fromId },
  }) as ResDataType;
}

// 发送离线消息
export async function addOfflineMessageService(
  fromId: string
): Promise<ResDataType> {
  return request.post("/message/offline/single", {
    params: { fromId },
  }) as ResDataType;
}

// 阅读离线消息
export async function readOfflineMessageService(
  msgIds: string[]
): Promise<ResDataType> {
  return request.put("/message/offline", { msgIds }) as ResDataType;
}

// 获取所有消息
export async function getAllMsgListService(): Promise<ResDataType> {
  return request.get("/message/all") as ResDataType;
}

// 获取某人发送的消息
export async function getAllMsgByFromIdService(
  fromId: string
): Promise<ResDataType> {
  return request.get("/message/single", { params: { fromId } }) as ResDataType;
}

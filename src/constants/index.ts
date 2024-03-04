export const PRIVATE_CHAT_TYPE = 0;
export const GROUP_CHAT_TYPE = 1;

export const VALID_FILE_TYPES = [
  "png",
  "jpg",
  "jpeg",
  "gif",
  "zip",
  "rar",
  "gzip",
  "pdf",
  "txt",
  "json",
  "doc",
  "docx",
  "csv",
  "js",
  "html",
  "css",
  "mp4",
  "mp3",
];
export const MAX_UPLOAD_FILE_SIZE: number =
  (parseInt(process.env.REACT_APP_MAX_UPLOAD_FILE_SIZE || "") || 10) *
  1024 *
  1024;

export enum MSG_TYPE {
  TEXT_MSG = 0,
  IMG_MSG = 1,
  FILE_MSG = 2,
  AUDIO_MSG = 3,
}
export enum CHAT_TYPE {
  PRIVATE_CHAT = 0,
  GROUP_CHAT = 1,
}

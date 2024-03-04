import dir from "./dir.png";
import png from "./file_pic.png";
import word from "./file_word.png";
import ppt from "./file_ppt.png";
import pdf from "./file_pdf.png";
import rar from "./file_rar.png";
import zip from "./file_zip.png";
import txt from "./file_txt.png";
import gif from "./file_gif.png";
import json from "./file_json.png";
import unkown from "./file_unknown.png";
import mp3 from "./file_music.png";
import mp4 from "./file_video.png";

//  文件图片Map映射
export const fileImgMap = {
  dir,
  png,
  jpg: png,
  jpeg: png,
  docx: word,
  doc: word,
  ppt,
  pptx: ppt,
  rar,
  zip,
  pdf,
  txt,
  gif: require("./file_gif.png"),
  json: require("./file_json.png"),
  mp3,
  mp4,
  unknown: require("./file_unknown.png"),
};

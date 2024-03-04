/**
 * 对文件进行Base64编码
 * @param file
 * @returns
 */
export const encodeFile = (file: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new window.FileReader();

    if (!file) {
      reject();
      return;
    }

    reader.onload = (readerEvent) => {
      resolve(window.btoa((readerEvent.target as any).result));
    };

    reader.readAsBinaryString(file);
  });
};

/**
 * 获取文件下载链接
 * @param encodedFile
 * @param fileType
 * @returns
 */
export const getObjectUrl = (encodedFile, fileType) => {
  const b64 = unescape(encodedFile);
  const sliceSize = 1024;
  const byteCharacters = window.atob(b64);
  const byteArrays: Uint8Array[] = [];

  for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
    const slice = byteCharacters.slice(offset, offset + sliceSize);

    const byteNumbers = new Array(slice.length);
    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);

    byteArrays.push(byteArray);
  }

  if (byteArrays.length <= 0) {
    return "";
  }

  const blob = new window.Blob(byteArrays, { type: fileType });

  const url = window.URL.createObjectURL(blob);
  return url;
};

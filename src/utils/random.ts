export function generateUniqueString() {
  const characters =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";

  while (result.length < 4) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    const randomChar = characters[randomIndex];

    if (result.indexOf(randomChar) === -1) {
      result += randomChar;
    }
  }

  return result;
}

export const generateId = () => {
  return Math.random().toString(16).substr(2, 4);
};

const isProd = process.env.NODE_ENV === "production";
const config = {
  withCredentials: true,
  autoConnect: false,
};
const wsURL = isProd ? "wss://59.188.27.200" : "ws://127.0.0.1:8100";
// 开发环境跨域配置
const baseURL = isProd ? process.env.REACT_APP_BASE_URL : "/api";
const meetingURL = isProd
  ? process.env.REACT_APP_MEETING_URL
  : "localhost:8081";
const enableEncryption = !!process.env.REACT_APP_ENABLE_ENCRYPTION || true;
export { wsURL, config, baseURL, meetingURL, enableEncryption };

const path = require("path");

const resolve = (pathname) => path.resolve(__dirname, pathname);

const TerserPlugin = require("terser-webpack-plugin");
module.exports = {
  devServer: {
    // 所有以api开头的路由，会转发到 http://localhost:3001
    // 这样前端的路径可以不用写前面的域名 +
    proxy: {
      "/api": "http://localhost:8100",
    },
  },
  // webpack
  webpack: {
    alias: {
      "@": resolve("src"),
      components: resolve("src/components"),
      utils: resolve("src/utils"),
    },
  },
};

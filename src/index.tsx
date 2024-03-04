import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import "./App.css";
import "./index.css";
import App from "./App";
import { Provider } from "react-redux";
import store from "@/store";
const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
console.log("打包版本");
if (process.env.NODE_ENV === "production") {
  console.log = () => {};
  console.error = () => {};
  console.debug = () => {};
}
root.render(
  <Suspense fallback="loading...">
    {/*  将store以上下文的方式注入根组件中 */}
    <Provider store={store}>
      <App />
    </Provider>
  </Suspense>
);

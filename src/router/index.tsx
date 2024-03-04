import React, { lazy, useEffect, useMemo } from "react";
import {
  createBrowserRouter,
  Navigate,
  Route,
  Routes,
  useMatches,
  useOutlet,
} from "react-router-dom";
import type { RouteObject } from "react-router-dom";
import { useAppSelector } from "@/store";
import isMobile from "@/utils/isMobile";
import NotFound from "@/views/NotFound/NotFound";

let Login = lazy(() => import("../views/Login/Login"));
let Home = lazy(() => import("../views/Home/Home"));

//判断操作系统
if(isMobile()) {
  Login = lazy(() => import("../views_mobile/Login/Login"));
  Home = lazy(() => import("../views_mobile/Home/Home"));
  // alert("OS is Mobile");
}

const whiteList: string[] = ["/login"];
/**
 * 实现路由鉴权，并根据路由修改网页标题
 * @returns 通过时为 page，反之 PageLogin
 */
function AuthRoute() {
  /**
   * 1.获取路由匹配信息
   * 2.获取子路由元素
   * 3.获取 store 中的登录信息
   */
  const matches = useMatches(); //这个钩子只有 data Router 下能用
  const outlet = useOutlet();
  const token = useAppSelector((state) => state.user.token);
  /**
   * 当前路径是否在白名单？
   * 当前是否已登录？
   * 都不是则重向定到 PageLogin
   */
  const page = useMemo(() => {
    const { pathname } = matches[1];
    const isInWL = whiteList.includes(pathname);
    console.log(isInWL, token, outlet);
    if (isInWL) return outlet;
    if (token) return outlet;
    return <Navigate to="login" replace />;
  }, [token, matches, outlet]);
  return page;
}

export interface RouteConfig {
  path: string;
  element: React.ReactNode;
  auth: boolean;
  children?: RouteConfig[];
  redirect?: string;
  handle?: any;
}
export const routes: RouteConfig[] = [
  {
    path: "",
    element: <Navigate to="login" />,
    auth: true,
  },
  {
    path: "login",
    element: <Login />,
    children: [],
    auth: false,
  },
  {
    path: "home",
    element: <Home />,
    children: [],
    auth: true,
  },
  { path: "*", element: <Navigate to="404" replace />, auth: true },
  {
    path: "404",
    element: <NotFound />,
    handle: { title: "404页" },
    auth: false,
  },
];

const router = createBrowserRouter(routes);

export default router;

// 常用路由常量
export const LOGIN_PATHNAME = "/user/login";
export const REGISTER_PATHNAME = "/user/register";

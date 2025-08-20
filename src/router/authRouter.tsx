import { message } from "antd";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { matchRoutes, useLocation, useNavigate } from "react-router-dom";
import { routes } from "./index";
import { loginInitKey } from "@/utils/keyManage";

const AuthRoute = ({ children, auth }: any) => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token") || "";
  const mathchs = matchRoutes(routes, location);
  const isExist = mathchs?.some((item) => item.pathname == location.pathname);

  useEffect(() => {
    if (!token && auth) {
      message.error("请登录!");
      navigate("/login");
    }
    // 这里判断条件是：token 存在并且是匹配到路由并且是已经登录的状态
    if (token) {
      // if (ItokenExpired(token).result = true) navigate("/login")

      // 如果你已经登录，那么不允许你通过浏览器里直接访问login跳转到login路由，必须通过logout来控制退出登录或者是token过期返回登录界面
      if (location.pathname === "/" || location.pathname === "/login") {
        navigate("/home");
      } else {
        // 如果是其他路由就跳到其他的路由
        navigate(location.pathname);
      }
    }
  }, [token, location.pathname]);

  return children;
};
export default AuthRoute;

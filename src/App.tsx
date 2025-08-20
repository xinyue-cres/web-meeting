import React, { useEffect, Suspense } from "react";
import {
  RouterProvider,
  Route,
  Routes,
  BrowserRouter,
  HashRouter,
} from "react-router-dom";
import routerConfig, { routes } from "./router";
import AuthRoute from "./router/authRouter";
import "@/utils/kms";
function App() {
  const RouteAuthFun = (routeList) => {
    return routeList.map((item) => {
      return (
        <Route
          path={item.path}
          element={
            <AuthRoute auth={item.auth} key={item.path}>
              {item.element}
            </AuthRoute>
          }
          key={item.path}
        >
          {/* 递归调用，因为可能存在多级的路由 */}
          {item?.children && RouteAuthFun(item.children)}
        </Route>
      );
    });
  };
  return (
    <div className="App">
      <Suspense>
        {/* <RouterProvider router={routerConfig}></RouterProvider>
         */}
        <BrowserRouter>
          <Routes>{RouteAuthFun(routes)}</Routes>
        </BrowserRouter>
      </Suspense>
    </div>
  );
}

export default App;

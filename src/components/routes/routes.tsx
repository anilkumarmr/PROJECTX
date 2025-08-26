// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck

import { lazy } from "react";
import {
  Navigate,
  createBrowserRouter,
  RouterProvider,
  Outlet,
} from "react-router-dom";
import { useSelector } from "react-redux";
import { wait } from "../../utils";
import Auth from "../auth";
import UserLayout from "../user/UserLayout";

const Dashboard = lazy(() =>
  wait(1000).then(() => import("../user/Dashboard"))
);
const Report = lazy(() => wait(1000).then(() => import("../user/Reports")));
const Team = lazy(() => wait(1000).then(() => import("../user/Team")));
const Settings = lazy(() => wait(1000).then(() => import("../user/Settings")));

const PrivateRoute = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

const routes = createBrowserRouter([
  {
    path: "/login",
    element: <Auth />,
  },
  {
    path: "/",
    element: <PrivateRoute />,
    children: [
      {
        element: <UserLayout />,
        children: [
          { path: "/dashboard", element: <Dashboard /> },
          { path: "/team", element: <Team /> },
          { path: "/reports", element: <Report /> },
          { path: "/settings", element: <Settings /> },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);

const AppRoutes = () => {
  return <RouterProvider router={routes} />;
};

export default AppRoutes;

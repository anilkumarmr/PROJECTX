import { lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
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

const PrivateRoute = ({ children }) => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <PrivateRoute>
              <UserLayout />
            </PrivateRoute>
          }
        >
          <Route path="/" index element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/team" element={<Team />} />
          <Route path="/reports" element={<Report />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        {/* <Route path="/" index element={<Navigate to="/login" />} /> */}
        <Route path="/login" element={<Auth />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;

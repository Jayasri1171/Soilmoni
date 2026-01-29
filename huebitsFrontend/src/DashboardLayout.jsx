import { Outlet } from "react-router-dom";
import TopBar from "./topbar";

const DashboardLayout = () => {
  return (
    <>
      <TopBar />
      <Outlet />
    </>
  );
};

export default DashboardLayout;

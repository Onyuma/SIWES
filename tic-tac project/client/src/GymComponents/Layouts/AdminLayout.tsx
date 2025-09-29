import { Outlet } from "react-router";
import NavBar from "../NavBar";
import ChatBadge from "../ChatBadge";

const AdminLayout = () => {
  return (
    <>
      <NavBar color="bg-emerald-400" />
      <ChatBadge />
      <Outlet />
    </>
  );
};

export default AdminLayout;

import { Outlet } from "react-router";
import NavBar from "../NavBar";
import ChatBadge from "../ChatBadge";

const Layout = () => {
  return (
    <>
      <NavBar color="bg-neutral-950" />
      <ChatBadge />
      <Outlet />
    </>
  );
};

export default Layout;

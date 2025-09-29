import { Outlet } from "react-router";

const VanDetailLayout = () => {
  return (
    <>
      <main>
        <div className="flex flex-col h-screen items-center justify-center">
          {<Outlet />}
        </div>
      </main>
    </>
  );
};
export default VanDetailLayout;

import { NavLink } from "react-router";

interface NavProps {
  color: string;
}
const NavBar = ({ color }: NavProps) => {
  const storage = localStorage;
  const isLoggedIn = storage.getItem("isLoggedIn");

  return (
    <>
      <div
        className={"flex top-0 mb-8 h-12 w-full justify-between px-15 " + color}
      >
        <NavLink to=".">
          <img className="size-15" src="/images/gym-logo.png" />
        </NavLink>

        <div className="flex gap-10 flex-row items-center justify-between text-gray-300 font-medium">
          <div className=" p-3">
            <NavLink
              state={{ isLoggedIn: false }}
              className={({ isActive }) =>
                isActive ? "text-orange-400 font-bold" : undefined
              }
              to="book"
              end
            >
              Book a Class
            </NavLink>
          </div>
          <div className=" p-3">
            <NavLink
              className={({ isActive }) =>
                isActive ? "text-orange-400 font-bold" : undefined
              }
              to="verify"
            >
              Verify Membership
            </NavLink>
          </div>
          <div className=" p-3">
            <NavLink to="/meet">Meet Your Instructor</NavLink>
          </div>
          <div className=" p-3">
            <NavLink to={"/contact"}>Contact Us</NavLink>
          </div>

          <div className=" p-3">
            {storage.getItem("isLoggedIn") ? (
              <NavLink
                to={"/login"}
                onClick={() => {
                  storage.removeItem("isLoggedIn");
                }}
              >
                Logout
              </NavLink>
            ) : (
              <NavLink to={"/login"}>Login</NavLink>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default NavBar;

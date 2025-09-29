import Link from "next/link";

interface NavProps {
  color: string;
}
const NavBar = ({ color }: NavProps) => {
  return (
    <>
      <div
        className={"flex top-0 mb-8 h-12 w-dvw justify-between px-15 " + color}
      >
        <Link href=".">
          <img className="size-15" src="/images/gym-logo.png" />
        </Link>

        <div className="flex gap-10 flex-row items-center justify-between text-gray-300 font-medium">
          <div className=" p-3">
            <Link className={"text-orange-400 font-bold"} href="book">
              Book a Class
            </Link>
          </div>
          <div className=" p-3">
            <Link className={"text-orange-400 font-bold"} href="verify">
              Verify Membership
            </Link>
          </div>
          <div className=" p-3">
            <Link href="/meet">Meet Your Instructor</Link>
          </div>
          <div className=" p-3">
            <Link href={"/contact"}>Contact Us</Link>
          </div>

          <div className=" p-3">
            <Link href={"/login"}>Login</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavBar;

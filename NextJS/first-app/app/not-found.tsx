import Button from "@/ui/Button";
import Link from "next/link";

const NotFound = () => {
  return (
    <div className="flex flex-col w-dvw h-dvh gap-3 justify-center items-center">
      <h1 className="text-white font-extrabold  text-6xl">404</h1>
      <h2 className="text-amber-200 font-extrabold text-3xl">Page Not Found</h2>
      <Link href="/">
        <Button
          title="Go back Home"
          style="border-2 px-5 shadom-md py-2 rounded-[15px] text-white font-bold cursor-pointer"
        />
      </Link>
    </div>
  );
};

export default NotFound;

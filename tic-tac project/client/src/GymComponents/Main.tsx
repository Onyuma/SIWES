import { useEffect, useRef } from "react";
import CategoryBadge from "./CategoryBadge";
import MainIntro from "./MainIntro";
import io from "socket.io-client";

const Main = () => {
  const ref = useRef(null);
  const socket = io("http://localhost:1111/");

  function connectSocket() {
    socket.on("connnection", () => {
      console.log("Connected to server");
    });
    socket.on("disconnect", () => {
      console.log("Disconnected from server");
    });
  }
  useEffect(() => {
    connectSocket();
    ref.current!.scrollIntoView({ behavior: "smooth" });

    // Cleanup function to disconnect socket when component unmounts
    return () => {
      socket.disconnect();
      console.log("Socket disconnected");
    };
  }, []);

  return (
    <>
      {/*Main container*/}
      <div ref={ref} className="h-screen max-w-full">
        <MainIntro />
        <CategoryBadge />
      </div>

      {/* <div className="flex items-center justify-center py-6">
        <p className="underline underline-offset-8 drop-shadow-xl drop-shadow-gray-900 text-gray-300 font-bold text-2xl m-4 items-center">
          Meet Our Team
        </p>
        <div className="flex items-center justify-center hover:bg-sky-300 w-2xl h-40 bg-amber-100 group">
          <p className="hidden group-hover:block group-hover:text-white">
            Click Me
          </p>
        </div>
      </div> */}
      <div className="grid grid-cols-2 h-screen items-center justify-center px-15"></div>
    </>
  );
};

export default Main;

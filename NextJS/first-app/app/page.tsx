import Image from "next/image";
import "./globals.css";
import Link from "next/link";
import Button from "@/ui/Button";
import gymlogo from "@/public/images/Gym-PNG-Photo.png";

const MainIntro = () => {
  return (
    <>
      {/* Text Content Container */}
      <div className="flex flex-col items-center justify-center gap-3 ">
        <div className="flex flex-col justify-center items-start">
          <p className=" tracking-tight text-[15px] text-white font-bold">
            EXERCISE YOUR BODY, GET STRONGER
          </p>

          <p className="tracking-tight drop-shadow-xl drop-shadow-gray-900 text-white font-bold text-5xl mb-4">
            Simple fitness experience for everyone.
          </p>
          <div className="flex flex-col justify-center items-center">
            <p className="text-[14px] text-white font-semibold">
              We are your ultimate destination for fitness and well-being. Step
              in and transform with us!
            </p>
          </div>
          <div className="flex flex-col justify-between items-stretch mt-5 px-2 w-full gap-3">
            <Link href="/download">
              <Button
                title="Download App"
                style="w-full border-2 border-orange-500 text-white px-5 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-blue-950 transition duration-300 hover:animate-none hover:to-blue-950 hover:border-2 hover:border-white shadom-md p-[10px] rounded-[50px] font-bold cursor-pointer"
              />
            </Link>

            <Link href="/book">
              <Button
                title="Book a Class"
                style="w-full border-2 px-5 shadom-md p-[10px] rounded-[50px] text-white font-bold cursor-pointer"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Image container */}
      <div className="flex flex-col justify-center items-center ">
        <Image
          className="drop-shadow-pink-950 shrink-0 "
          src={gymlogo}
          alt="Gym main logo"
          priority
        />
      </div>
    </>
  );
};

export default MainIntro;

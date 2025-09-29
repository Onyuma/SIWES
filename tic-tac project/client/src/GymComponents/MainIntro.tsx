import { Link } from "react-router";

const MainIntro = () => {
  return (
    <div className="grid grid-cols-2  items-center justify-center px-15">
      {/* Text Content Container */}
      <div className="flex flex-col items-start gap-5">
        <div className="align-middle">
          <p className="tracking-tight text-[16px] text-gray-300 font-semibold">
            EXERCISE YOUR BODY, GET STRONGER
          </p>
          <p className="tracking-tight drop-shadow-xl drop-shadow-gray-900 text-white font-bold text-6xl mb-4">
            Simple fitness experience for everyone.
          </p>
          <p className="tracking-tight text-[16px] text-gray-300 font-medium">
            Welcome to <b>Jotech Gym</b>, your ultimate destination for fitness
            and well-being. Step in and transform with us!
          </p>
          <div className="flex gap-5 mt-6">
            <Link to="/download">
              <button className="text-white px-8 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-blue-950 transition duration-300 hover:animate-none hover:to-blue-950 hover:border-2 hover:border-white shadom-md p-[10px] rounded-[15px] font-bold cursor-pointer">
                Download App
              </button>
            </Link>

            <Link to="/book" state={{ isLoggedIn: false }}>
              <button className="border-2 px-8 shadom-md p-[10px] rounded-[15px] text-white font-bold cursor-pointer">
                Book a Class
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Image container */}
      <div>
        <img
          className="drop-shadow-pink-950 p-10 shrink-0"
          src="/images/Gym-PNG-Photo.png"
          alt="Gym main logo"
        />
      </div>
    </div>
  );
};

export default MainIntro;

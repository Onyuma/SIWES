interface GymProps {
  icon: ReactNode;
  category: string;
}
import type { ReactNode } from "react";

const GymCategory = ({ icon, category }: GymProps) => {
  return (
    <div className="cursor-pointer animate-pulse font-extrabold bg-gray-50/5 rounded-md p-3 flex flex-row justify-between gap-3 text-white items-center ">
      {/* <img className="size-12" src={src} alt={src} /> */}
      {icon}
      <p>{category}</p>
    </div>
  );
};

export default GymCategory;

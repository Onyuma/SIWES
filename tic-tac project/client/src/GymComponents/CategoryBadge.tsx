import { Link } from "react-router";
import GymCategory from "./GymCategory";
import { FaFacebook } from "react-icons/fa";
import { FaYoast } from "react-icons/fa";

const gymCategory = [
  {
    icon: <FaFacebook color="white" className="size-12" />,
    category: "YOGA STUDIOS",
  },
  {
    icon: <FaYoast color="white" className="size-12" />,
    category: "PILATES STUDIOS",
  },
  {
    icon: <FaYoast color="white" className="size-12" />,
    category: "Cycling/Spin Studios",
  },
  {
    icon: <FaYoast color="white" className="size-12" />,
    category: "Barre Studios",
  },
];

const CategoryBadge = () => {
  return (
    <div className="flex top-0 bg-[#0e121f] h-fit w-full justify-around px-15 py-3">
      {gymCategory.map((gymCategory, index) => {
        return (
          <Link to={`/book/${index}`}>
            <GymCategory
              icon={gymCategory.icon}
              category={gymCategory.category.toUpperCase()}
            />
          </Link>
        );
      })}
    </div>
  );
};

export default CategoryBadge;

import { useOutletContext } from "react-router";
import type { BookProps } from "../Book";

const SmallDetail = () => {
  const context = useOutletContext<BookProps>();

  return (
    <div className="grid p-1 m-1 bg-gray-50 h-15 w-40 has-hover:bg-gray-200 has-[a]:border-l-6 has-[a]:border-l-teal-400 items-center justify-center">
      <h2 className="peer">
        <span>{context.name}</span>
      </h2>
      <p className="peer-has-hover:text-red-600">
        Visit <a>here</a>
      </p>
    </div>
  );
};

export default SmallDetail;

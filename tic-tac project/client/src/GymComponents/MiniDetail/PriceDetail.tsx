import { useOutletContext } from "react-router";
import type { BookProps } from "../Book";

const PriceDetail = () => {
  const price = useOutletContext<BookProps>();
  return (
    <div className="grid text-black p-1 m-1 bg-gray-50  has-hover:bg-gray-200 border-l-6 border-l-teal-400 items-center justify-center">
      ${price.price}
    </div>
  );
};

export default PriceDetail;

interface BookProps {
  id: string;
  imageUrl: string;
  name: string;
  type: string;
  status: string;
  price?: number;
  onPayment(id: string): void;
}

function Book({ id, imageUrl, name, type, status, onPayment }: BookProps) {
  let borderColor;
  let bgColor;
  switch (status) {
    case "paid":
      borderColor = "border-teal-500";
      bgColor = "bg-teal-600";
      break;
    case "failed":
      borderColor = "border-red-500";
      bgColor = "bg-red-600";
      break;
    default:
      borderColor = "border-gray-300";
      bgColor = "bg-gray-600";
  }

  return (
    <div
      className={`flex flex-col p-8 sm:flex-row sm:items-center  sm:py-4 bg-gray-300 rounded-3xl border-2 ${borderColor} `}
    >
      <img
        className={`${status !== "paid" && "blur-lg"} mx-auto block h-24 rounded-full sm:mx-0 sm:shrink-0`}
        src={imageUrl}
        alt={name}
      />
      <div className="space-y-2 mx-2 text-center sm:text-left">
        <div className="space-y-0.5">
          <p className="text-lg font-semibold text-black">{name}</p>
          <p className="font-medium text-gray-500">{type}</p>
        </div>
        <button
          onClick={() => onPayment(id)}
          className={`${bgColor} text-white font-medium hover:border-transparent hover:bg-purple-600 hover:text-white 
            active:bg-purple-700 border-2 border-gray-300 px-2 py-1 max-w-fit rounded-2xl justify-center`}
        >
          {status.charAt(0).toUpperCase() + status.substring(1)}
        </button>
      </div>
    </div>
  );
}

export { Book };
export type { BookProps };

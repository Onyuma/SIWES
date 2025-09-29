interface FooterProps {
  cardTitle: string;
  cardBody: string;
}

const FooterCard = ({ cardTitle, cardBody }: FooterProps) => {
  return (
    <div className="bg-gray-800 rounded-lg px-6 py-8 ring shadow-xl ring-gray-900/5">
      <div>
        <span className="inline-flex items-center justify-center rounded-md bg-indigo-500 p-2 shadow-lg">
          <svg
            className="h-6 w-6 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          ></svg>
        </span>
      </div>
      <h3 className="text-white mt-5 text-base font-medium tracking-tight ">
        {cardTitle}
        {/* Writes upside-down */}
      </h3>
      <p className="text-gray-400 mt-2 text-sm ">
        {cardBody}
        {/* The Zero Gravity Pen can be used to write in any orientation, including
        upside-down. It even works in outer space. */}
      </p>
    </div>
  );
};

export default FooterCard;

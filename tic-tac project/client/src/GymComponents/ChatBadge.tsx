import { Link } from "react-router";
import imageUrl from "/images/message-icon.png";

const ChatBadge = () => {
  return (
    <Link to="/about">
      <div className="cursor-pointer animate-onyuma fixed bottom-3 right-3 mx-auto flex items-center gap-x-4 rounded-xl bg-[#32394d] p-3 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
        <img className="size-12 shrink-0" src={imageUrl} alt="GymAI Logo" />
        <div>
          <div className="text-lg font-medium text-white dark:text-white">
            GymAI
          </div>
          <p className="text-sky-200 dark:text-gray-400">Chat AI Instructor!</p>
        </div>
      </div>
    </Link>
  );
};

export default ChatBadge;

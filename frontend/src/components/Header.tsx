import { ROUTES } from "@/constant/routesPath";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="w-full bg-white shadow-md flex items-center justify-between px-6 py-3">
      <div
        className="text-xl font-bold cursor-pointer text-blue-700"
        onClick={() => navigate(ROUTES.HOME.path)}
      >
        QnA Forum
      </div>

      <div className="flex-1 px-4">
        <input
          type="text"
          placeholder="Search questions..."
          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-white font-semibold">
        <span>U</span>
      </div>
    </header>
  );
};

export default Header;

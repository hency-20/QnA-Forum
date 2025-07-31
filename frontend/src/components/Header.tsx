import { ROUTES } from "@/constant/routesPath";
import { currentUser } from "@/redux/ducks/user";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const user = useSelector(currentUser);

  const handleProfile = () => {
    navigate(ROUTES.USER_PROFILE.path);
  };

  return (
    <header className="w-full bg-white shadow flex items-center justify-between px-6 py-4">
      <div
        className="text-2xl font-bold cursor-pointer text-green-700"
        onClick={() => navigate(ROUTES.HOME.path)}
      >
        QnA Forum
      </div>

      <div className="flex-1 px-6 max-w-xl">
        <input
          type="text"
          placeholder="Search questions..."
          className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
        />
      </div>

      <div
        className="w-10 h-10 rounded-full overflow-hidden shadow cursor-pointer"
        onClick={handleProfile}
      >
        <img
          src={user.img}
          alt="profile"
          className="w-full h-full object-cover"
        />
      </div>
    </header>
  );
};

export default Header;

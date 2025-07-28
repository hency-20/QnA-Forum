import { ROUTES } from "@/constant/routesPath";
import { NavLink, useNavigate } from "react-router-dom";
import clsx from "clsx";
import Button from "@/common/Button";
import { dispatchClearUser } from "@/redux/dispatch/user.dispatch";
interface MenuItems {
  label: string;
  path: string;
}

const menuItems: MenuItems[] = [
  {
    label: "Home",
    path: ROUTES.HOME.path,
  },
  {
    label: "Questions",
    path: ROUTES.QUESTIONS.path,
  },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const handleClick = async () => {
    await dispatchClearUser();
    navigate(ROUTES.LOGIN.path);
  };
  return (
    <div className="w-60 bg-gray-200 min-h-screen h-full p-4 flex flex-col justify-between">
      <div>
        <ul className="flex flex-col gap-3">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  clsx(
                    "text-lg font-bold",
                    isActive ? "text-blue-600" : "text-gray-800"
                  )
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        
      </div>

      <Button onClick={handleClick} className="bg-red-500 text-white mt-6">
        Logout
      </Button>
    </div>
  );
};

export default Sidebar;

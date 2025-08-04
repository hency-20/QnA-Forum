import Button from '@/common/Button';
import { ROUTES } from '@/constant/routesPath';
import { dispatchClearUser } from '@/redux/dispatch/user.dispatch';
import clsx from 'clsx';
import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom';

interface MenuItems {
  label: string;
  path: string;
}

const menuItems: MenuItems[] = [
  {
    label: "Home",
    path: ROUTES.ADMINDASH.path,
  },
//   {
//     label: "Questions",
//     path: ROUTES.QUESTIONS.path,
//   },
//   {
//     label: "Activity",
//     path: ROUTES.ACTIVITY.path,
//   },
];

const AdminSidebar = () => {
    const navigate = useNavigate();
     const handleClick = async () => {
    await dispatchClearUser();
    navigate(ROUTES.LOGIN.path);
  };
  return (
    <div className="w-64 bg-white shadow-lg min-h-screen h-full p-6 flex flex-col gap-6">
      <ul className="flex flex-col gap-4 mb-4">
        {menuItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                clsx(
                  "text-lg font-semibold px-2 py-1 rounded",
                  isActive
                    ? "text-green-700 bg-green-100"
                    : "text-gray-800 hover:text-green-700"
                )
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

<br />
      <Button
        onClick={handleClick}
        className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded shadow"
      >
        Logout
      </Button>
    </div>
  )
}

export default AdminSidebar

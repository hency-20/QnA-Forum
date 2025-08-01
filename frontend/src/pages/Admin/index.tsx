import Button from "@/common/Button";
import { ROUTES } from "@/constant/routesPath";
import { dispatchClearUser } from "@/redux/dispatch/user.dispatch";
import React from "react";
import { useNavigate } from "react-router-dom";

const AdminDash = () => {
  const navigate = useNavigate();
  const handleClick = async () => {
    await dispatchClearUser();
    navigate(ROUTES.LOGIN.path);
  };
  return (
    <div>
      Admin dashboard
      <Button
        onClick={handleClick}
        className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded shadow"
      >
        Logout
      </Button>
    </div>
  );
};

export default AdminDash;

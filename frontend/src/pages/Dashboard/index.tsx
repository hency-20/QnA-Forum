import React from "react";
import Button from "../../common/Button";
import { dispatchClearUser } from "../../redux/dispatch/user.dispatch";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constant/routesPath";

const Dashboard = () => {
  const navigate = useNavigate();
  
  const handleClick = async () => {
    await dispatchClearUser();
    navigate(ROUTES.LOGIN.path);
  };

  return (
    <div>
      Dashboard
      <Button onClick={handleClick}>Logout</Button>
    </div>
  );
};

export default Dashboard;

import { type PropsWithChildren } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { currentUser } from "@/redux/ducks/user";
import { ROUTES } from "@/constant/routesPath";

type Props = PropsWithChildren & {
  allowedRoles?: string[];
};

const RoleBasedRoute: React.FC<Props> = ({ children, allowedRoles }) => {
  const { isLoggedIn, role } = useSelector(currentUser);

  if (!isLoggedIn) {
    return <Navigate to={ROUTES.LOGIN.path} />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={ROUTES.DEFAULT.path} />;
  }

  return children;
};

export default RoleBasedRoute;

import { type PropsWithChildren, Suspense } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import SectionLoader from "../../common/Loader/SectionLoader";
import { ROUTES } from "../../constant/routesPath";
import { currentUser } from "../../redux/ducks/user";

const AuthenticateRoute: React.FC<PropsWithChildren> = ({ children }) => {
  console.log(currentUser, "inside authenticate");
  console.log(useSelector(currentUser));
  
  
  const { isLoggedIn } = useSelector(currentUser);

  if (!isLoggedIn) {
    return <Navigate to={ROUTES.DEFAULT.path} />;
  }

  return <Suspense fallback={<SectionLoader />}>{children}</Suspense>;
};

export default AuthenticateRoute;

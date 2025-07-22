import { type PropsWithChildren } from 'react';
import { Navigate } from 'react-router-dom';
import { ROUTES } from '../../constant/routesPath';
// import { currentUser } from '../../redux/ducks/user';

export const UnAuthenticateRoute: React.FC<PropsWithChildren> = () => {
  // const { isLoggedIn } = useSelector(currentUser);

  // if (!isLoggedIn) {
  //   return <Suspense fallback={<SectionLoader />}>{children}</Suspense>;
  // }

  return <Navigate to={ROUTES.DEFAULT.path} />;
};

export default UnAuthenticateRoute;

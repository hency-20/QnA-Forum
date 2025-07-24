import { Suspense, type PropsWithChildren } from 'react';
// import { Navigate } from 'react-router-dom';
// import { ROUTES } from '../../constant/routesPath';
import SectionLoader from '../../common/Loader/SectionLoader';
// import { currentUser } from '../../redux/ducks/user';

export const UnAuthenticateRoute: React.FC<PropsWithChildren> = ({ children }) => {
  // const { isLoggedIn } = useSelector(currentUser);

  // if (!isLoggedIn) {
  //   return <Suspense fallback={<SectionLoader />}>{children}</Suspense>;
  // }

  return <Suspense fallback={<SectionLoader />}>{children}</Suspense>;
};

export default UnAuthenticateRoute;

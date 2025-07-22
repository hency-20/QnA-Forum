import { type PropsWithChildren, Suspense } from 'react';
import SectionLoader from '../../common/Loader/SectionLoader';


const AuthenticateRoute: React.FC<PropsWithChildren> = ({ children }) => {
//   const { isLoggedIn } = useSelector(currentUser);

//   if (!isLoggedIn) {
//     return <Navigate to={ROUTES.DEFAULT.path} />;
//   }

  return <Suspense fallback={<SectionLoader />}>{children}</Suspense>;
};

export default AuthenticateRoute;

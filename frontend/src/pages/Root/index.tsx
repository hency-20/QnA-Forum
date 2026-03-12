import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import SectionLoader from '@/common/Loader/SectionLoader';
import { ROUTES } from '@/constant/routesPath';
import { currentUser } from '@/redux/ducks/user';

const Root = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useSelector(currentUser);

  const redirect = () => {
    if (isLoggedIn) {
      return navigate(ROUTES.HOME.path);
    }
    return navigate(ROUTES.REGISTER.path);
  };

  useEffect(() => {
    redirect();
  }, []);

  return <SectionLoader />;
};

export default Root;

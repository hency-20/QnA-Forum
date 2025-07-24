import React, { useEffect } from 'react'
import { ROUTES } from '../../constant/routesPath';
 import SectionLoader from '../../common/Loader/SectionLoader'
import { useNavigate } from 'react-router-dom';

const Root = () => {

   const navigate = useNavigate();
 

  const redirect = () => {
   
    return navigate(ROUTES.REGISTER.path);
  };

  useEffect(() => {
    redirect();
  }, []);

  return <SectionLoader />;
}

export default Root;

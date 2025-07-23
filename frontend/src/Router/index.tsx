import { Suspense } from 'react';
import {
  type RouteObject,
  RouterProvider,
  createBrowserRouter
} from 'react-router-dom';
import AuthenticateRoute from './RouteGuard/AuthenticateRoute';
import UnAuthenticateRoute from './RouteGuard/UnAuthenticateRoute';
import ErrorBoundary from '../common/ErrorBoundary';

import { ROUTES } from '../constant/routesPath';

const applySuspense = (routes: RouteObject[]): RouteObject[] => {
  return routes.map((route) => ({
    ...route,
    element: (
      <Suspense fallback={<div>Loading...</div>}>{route.element}</Suspense>
    )
  }));
};

export const RoutesArray: RouteObject[] = applySuspense([
  ...Object.keys(ROUTES).map((key) => {
    const route = ROUTES[key as keyof typeof ROUTES];

    const routeObj: RouteObject = {
      path: route.path,
      element: route.element
    };

    if (route.routeType === 'authenticate') {
      routeObj['element'] = (
        <AuthenticateRoute>
       
           
              <ErrorBoundary >
                {route.element}
              </ErrorBoundary>
            
        
        </AuthenticateRoute>
      );
    } else if (route.routeType === 'un-authenticate') {
      routeObj['element'] = (
        <UnAuthenticateRoute>{route.element}</UnAuthenticateRoute>
      );
    }else {
  routeObj.element = (
    <ErrorBoundary>{route.element}</ErrorBoundary>
  );
}

    return routeObj;
  })
]);

const AllRoute = createBrowserRouter(RoutesArray);

const Route = () => <RouterProvider router={AllRoute} />;

export default Route;

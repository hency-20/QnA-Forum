import { Suspense } from "react";
import {
  type RouteObject,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";
import AuthenticateRoute from "./RouteGuard/AuthenticateRoute";
import UnAuthenticateRoute from "./RouteGuard/UnAuthenticateRoute";
import ErrorBoundary from "../common/ErrorBoundary";
import { ROUTES } from "../constant/routesPath";
import RoleBasedRoute from "./RouteGuard/RoleBasedRoute";
import LayoutWrapper from "./RouteGuard/LayoutWrapper";

const applySuspense = (routes: RouteObject[]): RouteObject[] => {
  return routes.map((route) => ({
    ...route,
    element: (
      <Suspense fallback={<div>Loading...</div>}>{route.element}</Suspense>
    ),
  }));
};

export const RoutesArray: RouteObject[] = applySuspense([
  ...Object.keys(ROUTES).map((key) => {
    const route = ROUTES[key as keyof typeof ROUTES];

    const routeObj: RouteObject = {
      path: route.path,
      element: route.element,
    };

    if (route.routeType === "authenticate") {
      routeObj.element = (
        <AuthenticateRoute>
          <RoleBasedRoute allowedRoles={route.allowedRoles}>
            <LayoutWrapper allowedRoles={route.allowedRoles}>
              {ROUTES.HOME.path !== route.path ? (
                <ErrorBoundary path={ROUTES.HOME.path}>
                  {route.element}
                </ErrorBoundary>
              ) : (
                route.element
              )}
            </LayoutWrapper>
          </RoleBasedRoute>
        </AuthenticateRoute>
      );
    } else if (route.routeType === "un-authenticate") {
      routeObj["element"] = (
        <UnAuthenticateRoute>{route.element}</UnAuthenticateRoute>
      );
    }

    return routeObj;
  }),
]);

const AllRoute = createBrowserRouter(RoutesArray);

const Route = () => <RouterProvider router={AllRoute} />;

export default Route;

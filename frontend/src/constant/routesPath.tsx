import { lazy } from 'react';
import { type RouteObject } from 'react-router-dom';

const Root = lazy(() => import('../pages/Root'));
const Register = lazy(() => import('../pages/Register'));
const Login  =  lazy(() => import('../pages/Login'));
const Dashboard  =  lazy(() => import('../pages/Dashboard'));


export type RoutesType = {
  [key in
    | 'DEFAULT'
  | 'REGISTER'
| 'LOGIN'
| 'DASHBOARD']: {
    path: string;
    headerName?: string;
    routeType: 'public' | 'authenticate' | 'un-authenticate';
    element: RouteObject['element'];

  };
}


export const ROUTES: RoutesType = {
  DEFAULT: {
    path: '/',
    routeType: 'public',
    element: <Root />
  },
   REGISTER: {
    path: '/register',
    routeType: 'un-authenticate',
    element: <Register />
  },
  LOGIN: {
     path: '/login',
    routeType: 'un-authenticate',
    element: <Login />
  },
  DASHBOARD: {
     path: '/dashboard',
    routeType: 'authenticate',
    element: <Dashboard />
  }

 
} as const;

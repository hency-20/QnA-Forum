import { lazy } from 'react';
import { type RouteObject } from 'react-router-dom';

const Root = lazy(() => import('../pages/Root'));


export type RoutesType = {
  [key in
    | 'DEFAULT']: {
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
 
} as const;

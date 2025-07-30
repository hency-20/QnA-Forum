import { lazy } from "react";
import { type RouteObject } from "react-router-dom";

const Root = lazy(() => import("@/pages/Root"));
const Register = lazy(() => import("@/pages/Register"));
const Login = lazy(() => import("@/pages/Login"));
const Home = lazy(() => import("@/pages/Home"));
const AskQuestion = lazy(() => import("@/pages/AskQuestion"));
const Questions = lazy(() => import('@/pages/Question'));
const QuestionInfo = lazy(() => import('../pages/QuestionDetailPage'));
const UserProfile = lazy(() => import('../pages/UserProfile'))

export type RoutesType = {
  [key in "DEFAULT" | "REGISTER" | "LOGIN" | "HOME" | 'ASK_QUESTION' 
    | 'QUESTIONS' | "QUESTIONINFO" | "USER_PROFILE"]: {
    path: string;
    headerName?: string;
    routeType: "public" | "authenticate" | "un-authenticate";
    element: RouteObject["element"];
  };
}& {
  [key in 'QUESTIONINFO']: {
    navigatePath: (id: string) => string;
  };
};

export const ROUTES: RoutesType = {
  DEFAULT: {
    path: "/",
    routeType: "public",
    element: <Root />,
  },
  REGISTER: {
    path: "/register",
    routeType: "un-authenticate",
    element: <Register />,
  },
  LOGIN: {
    path: "/login",
    routeType: "un-authenticate",
    element: <Login />,
  },
  HOME: {
    path: "/home",
    routeType: "authenticate",
    element: <Home />,
  },
   ASK_QUESTION: {
    path: '/ask-question',
    routeType: 'authenticate',
    element: <AskQuestion />
  },
  USER_PROFILE: {
     path: '/profile',
    routeType: 'authenticate',
    element: <UserProfile />
  }
  ,
  QUESTIONS: {
    path: '/questions',
    routeType: 'authenticate',
    element: <Questions />
  },
  QUESTIONINFO: {
     path: '/questions/:id',
    routeType: 'authenticate',
    headerName: 'Edit User',
    element: <QuestionInfo />,
    navigatePath: (id: string) => `/questions/${id}`
  }
} as const;

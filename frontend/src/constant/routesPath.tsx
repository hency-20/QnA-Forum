import { lazy } from "react";
import { type RouteObject } from "react-router-dom";

const Root = lazy(() => import("@/pages/Root"));
const Register = lazy(() => import("@/pages/Register"));
const Login = lazy(() => import("@/pages/Login"));
const Home = lazy(() => import("@/pages/Home"));
const AskQuestion = lazy(() => import("@/pages/AskQuestion"));
const Questions = lazy(() => import("@/pages/Question"));
const QuestionInfo = lazy(() => import("../pages/QuestionDetailPage"));
const UserProfile = lazy(() => import("../pages/UserProfile"));
const Activity = lazy(() => import("../pages/Activity"));
const AdminDash = lazy(() => import("../pages/Admin"));
const SearchPage = lazy(() => import("../pages/SearchPage"));
const Users = lazy(() => import("../pages/Users"))

export type RoutesType = {
  [key in
    | "DEFAULT"
    | "REGISTER"
    | "LOGIN"
    | "HOME"  
    | "ASK_QUESTION"
    | "QUESTIONS"
    | "QUESTIONINFO"
    | "USER_PROFILE"
    | "SEARCH"
    | "ACTIVITY" | "ADMINDASH"
  | "USERS"]: {
    path: string;

    routeType: "public" | "authenticate" | "un-authenticate";
    allowedRoles: string[];
    element: RouteObject["element"];
  };
} & {
  [key in "QUESTIONINFO"]: {
    navigatePath: (id: string) => string;
  };
};

export const ROUTES: RoutesType = {
  DEFAULT: {
    path: "/",
    routeType: "public",
    element: <Root />,
    allowedRoles: ["user", "admin"],
  },
  REGISTER: {
    path: "/register",
    routeType: "un-authenticate",
    allowedRoles: ["user"],
    element: <Register />,
  },
  LOGIN: {
    path: "/login",
    routeType: "un-authenticate",
    allowedRoles: ["user", "admin"],
    element: <Login />,
  },
  HOME: {
    path: "/home",
    routeType: "authenticate",
    allowedRoles: ["user"],
    element: <Home />,
  },
  SEARCH: {
 path: "/search",
    routeType: "authenticate",
    allowedRoles: ["user"],
    element: <SearchPage />,
  },
  ASK_QUESTION: {
    path: "/ask-question",
    routeType: "authenticate",
    allowedRoles: ["user"],
    element: <AskQuestion />,
  },
  USER_PROFILE: {
    path: "/profile",
    routeType: "authenticate",
    allowedRoles: ["user"],
    element: <UserProfile />,
  },
  QUESTIONS: {
    path: "/questions",
    routeType: "authenticate",
    allowedRoles: ["user", "admin"],
    element: <Questions />,
  },
  QUESTIONINFO: {
    path: "/questions/:id",
    routeType: "authenticate",
    allowedRoles: ["user", "admin"],
    element: <QuestionInfo />,
    navigatePath: (id: string) => `/questions/${id}`,
  },
  ACTIVITY: {
    path: "/activity",
    routeType: "authenticate",
    allowedRoles: ["user"],
    element: <Activity />,
  },
  ADMINDASH: {
    path: "/admin",
    routeType: "authenticate",
    allowedRoles: ["admin"],
    element: <AdminDash />,
  },
  USERS: {
     path: "/users",
    routeType: "authenticate",
    allowedRoles: ["admin"],
    element: <Users />,
  }

} as const;

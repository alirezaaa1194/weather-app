import { lazy } from "react";
import { createBrowserRouter } from "react-router";
import { guestLoader } from "@/features/auth/services/auth.loaders";
import { dashboardLoader } from "@/features/dashboard/services/dashboard.loaders";

const LoginPageComp = lazy(() => import("@/pages/login/LoginPage"));
const DashboardPageComp = lazy(() => import("@/pages/dashboard/DashboardPage"));

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: LoginPageComp,
    loader: guestLoader,
  },
  {
    path: "/",
    Component: DashboardPageComp,
    loader: dashboardLoader,
  },
]);

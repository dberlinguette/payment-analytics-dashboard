import { createHashRouter } from "react-router";
import { DashboardLayout } from "./components/DashboardLayout";
import { Overview } from "./pages/Overview";
import { AuthorizationsDeclines } from "./pages/AuthorizationsDeclines";
import { CapturesRefunds } from "./pages/CapturesRefunds";
import { Merchants } from "./pages/Merchants";

export const router = createHashRouter([
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, Component: Overview },
      { path: "authorizations-declines", Component: AuthorizationsDeclines },
      { path: "captures-refunds", Component: CapturesRefunds },
      { path: "merchants", Component: Merchants },
    ],
  },
]);

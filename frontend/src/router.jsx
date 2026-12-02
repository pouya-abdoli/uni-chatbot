import { createBrowserRouter } from "react-router";

import AppLayout from "./layouts/AppLayout";
import Home from "./pages/Home";
import CurriculumChart from "./pages/CurriculumChart";

const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "curriculum-chart",
        Component: CurriculumChart,
      },
    ],
  },
]);

export default router;

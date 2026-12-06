import { createBrowserRouter } from "react-router";

import AppLayout from "./layouts/AppLayout";
import Home from "./pages/Home";
import CurriculumChart from "./pages/CurriculumChart";
import PrerequisiteAnalysis from "./pages/PrerequisiteAnalysis";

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
      {
        path: "prerequisites",
        Component: PrerequisiteAnalysis,
      },
    ],
  },
]);

export default router;

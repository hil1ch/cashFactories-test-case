import { createBrowserRouter, Navigate } from "react-router";
import { AppLayout } from "../components/AppLayout";
import { EditorPage } from "../pages/EditorPage";
import { TopicsPage } from "../pages/TopicsPage";
import { QuizzesPage } from "../pages/QuizzesPage";
import { PlayerPage } from "../pages/PlayerPage";
import { ResultPage } from "../pages/ResultPage";
import { ROUTER_PATHS } from "../constants/routes";

export const routes = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: ROUTER_PATHS.HOME, element: <EditorPage /> },
      { path: ROUTER_PATHS.TOPICS, element: <TopicsPage /> },
      { path: ROUTER_PATHS.QUIZZES, element: <QuizzesPage /> },
      { path: "/quizzes/:quizId/edit", element: <QuizzesPage /> },
    ],
  },
  { path: ROUTER_PATHS.PLAY, element: <PlayerPage /> },
  { path: ROUTER_PATHS.RESULT, element: <ResultPage /> },
  { path: "*", element: <Navigate to="/" replace /> },
]);

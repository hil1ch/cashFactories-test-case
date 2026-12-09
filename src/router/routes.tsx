import { Suspense, type ReactNode } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import { AppLayout } from "../components/AppLayout";
import { ROUTER_PATHS } from "../constants/routes";
import {
  LazyEditorPage,
  LazyPlayerPage,
  LazyQuizzesPage,
  LazyResultPage,
  LazyTopicsPage,
} from "./lazyPages";

function withPageFallback(element: ReactNode) {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-48 items-center justify-center gap-2 text-sm text-gray-500"
          role="status"
          aria-live="polite"
        >
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-gray-200 border-t-blue-400" />
          Загружаем страницу…
        </div>
      }
    >
      {element}
    </Suspense>
  );
}

export const routes = createBrowserRouter(
  [
    {
      element: <AppLayout />,
      children: [
        {
          path: ROUTER_PATHS.HOME,
          element: withPageFallback(<LazyEditorPage />),
        },
        {
          path: ROUTER_PATHS.TOPICS,
          element: withPageFallback(<LazyTopicsPage />),
        },
        {
          path: ROUTER_PATHS.QUIZZES,
          element: withPageFallback(<LazyQuizzesPage />),
        },
        {
          path: "/quizzes/:quizId/edit",
          element: withPageFallback(<LazyQuizzesPage />),
        },
      ],
    },
    {
      path: ROUTER_PATHS.PLAY,
      element: withPageFallback(<LazyPlayerPage />),
    },
    {
      path: ROUTER_PATHS.RESULT,
      element: withPageFallback(<LazyResultPage />),
    },
    { path: "*", element: <Navigate to={ROUTER_PATHS.HOME} replace /> },
  ],
  { basename: import.meta.env.BASE_URL },
);

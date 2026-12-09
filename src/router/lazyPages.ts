import { lazy } from "react";

export const LazyEditorPage = lazy(() =>
  import("../pages/EditorPage").then(({ EditorPage }) => ({ default: EditorPage })),
);
export const LazyTopicsPage = lazy(() =>
  import("../pages/TopicsPage").then(({ TopicsPage }) => ({ default: TopicsPage })),
);
export const LazyQuizzesPage = lazy(() =>
  import("../pages/QuizzesPage").then(({ QuizzesPage }) => ({ default: QuizzesPage })),
);
export const LazyPlayerPage = lazy(() =>
  import("../pages/PlayerPage").then(({ PlayerPage }) => ({ default: PlayerPage })),
);
export const LazyResultPage = lazy(() =>
  import("../pages/ResultPage").then(({ ResultPage }) => ({ default: ResultPage })),
);

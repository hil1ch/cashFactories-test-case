import { NavLink, Link } from "react-router";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { ROUTER_PATHS } from "../constants/routes";
import { LayoutGrid, Heart, SquareMenu } from "lucide-react";

export function AppSidebar() {
  const { quizzes, editorProgress } = useQuizFactory();
  const readyCount = quizzes.filter((quiz) => quiz.ready).length;

  const sidebarLinkClassName = ({ isActive }: { isActive: boolean }) =>
    `w-full h-10 flex items-center text-center px-3 relative border-0 rounded-lg text-sm gap-3 ${
      isActive ? "bg-blue-50 font-semibold" : "hover:bg-gray-50"
    }`;

  return (
    <aside className="w-64 flex-none basis-62 h-screen sticky top-0 flex flex-col px-4 py-4 bg-white border-r border-r-gray-200">
      <Link
        className="inline-flex items-center gap-2 bg-transparent border-0 p-0 text-2xl font-extrabold"
        to={ROUTER_PATHS.HOME}
      >
        <span className="grid place-items-center w-6 h-6 mr-0.5 rounded-lg text-base justify-center">
          ✳
        </span>
        quiz
        <span className="font-medium -ml-2">foundry</span>
      </Link>

      <nav className="grid gap-2 mt-15">
        <NavLink className={sidebarLinkClassName} to={ROUTER_PATHS.HOME}>
          <LayoutGrid size={16} /> <span>Обзор</span>
        </NavLink>
        <NavLink className={sidebarLinkClassName} to={ROUTER_PATHS.TOPICS}>
          <Heart size={16} /> <span>Популярные темы</span>
          <span className="ml-auto text-xs">3</span>
        </NavLink>
        <NavLink className={sidebarLinkClassName} to={ROUTER_PATHS.QUIZZES}>
          <SquareMenu size={16} /> <span>Мои опросники</span>
          <span className="ml-auto text-xs">{quizzes.length}</span>
        </NavLink>
      </nav>

      <div className="mt-auto">
        <div className="mx-5 py-3 px-3 border border-gray-200 rounded-lg">
          <div className="flex justify-between text-[8px] font-bold items-center">
            <span className="text-gray-400">ПРОГРЕСС РЕДАКТОРА</span>
            <b className="text-[10px]">{editorProgress}%</b>
          </div>
          <div className="h-2 bg-[#eee] rounded-sm mt-3 overflow-hidden">
            <i
              style={{ width: `${editorProgress}%` }}
              className="block h-full bg-blue-400"
            />
          </div>
          <p className="text-[10px] text-gray-400 mt-2">
            {readyCount} из {quizzes.length} готовы к публикации
          </p>
        </div>
      </div>
    </aside>
  );
}

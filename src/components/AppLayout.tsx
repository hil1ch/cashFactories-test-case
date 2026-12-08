import { Outlet } from "react-router";
import { AppSidebar } from "./AppSidebar";

export function AppLayout() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 min-w-0">
        <header className="h-16 flex items-center justify-between px-11 bg-[#ffffffd9] border-b border-b-gray-200">
          <div className="text-xs">
            Рабочее пространство <span className="mx-2">/</span> <b>Редактор</b>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[10px]">
              <i className="w-1.5 h-1.5 inline-block rounded-full bg-[#77a86d]" />{" "}
              Все изменения сохранены
            </span>
          </div>
        </header>
        <Outlet />
      </main>
    </div>
  );
}

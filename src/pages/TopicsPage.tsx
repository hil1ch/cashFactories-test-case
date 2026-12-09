import { TopicGrid } from "../components/TopicGrid";
import { SourceList } from "../components/SourceList";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { topics } from "../data/topics";
import { UITag } from "../components/ui/UITag";

export function TopicsPage() {
  const { activeTopic } = useQuizFactory();
  const topic = topics[activeTopic];
  return (
    <div className="mx-auto px-11 pb-5 pt-10">
      <section className="mb-8.75 flex items-end justify-between gap-5 max-[720px]:flex-col max-[720px]:items-start">
        <div>
          <h1 className="my-2 text-2xl tracking-[-1px]">
            Популярные темы <span className="text-blue-300">✦</span>
          </h1>
          <p className="text-xs text-gray-400">
            Выберите любую тему и проверьте исходные материалы.
          </p>
        </div>
      </section>
      <TopicGrid />
      <section className="mt-3 flex items-center gap-3 rounded-[7px] border border-gray-200 bg-blue-50 px-3 py-3">
        <div className="grid h-7 w-7 flex-[0_0_30px] place-items-center rounded-[7px] bg-blue-100 text-black">
          ✳
        </div>
        <div className="flex-1">
          <div className="text-[10px] font-bold">ПОЧЕМУ ЭТА ТЕМА ПОПУЛЯРНА</div>
          <p className="text-[10px] text-gray-500 mb-3">{topic.description}</p>
          <p className="text-[10px] text-gray-500">
            Индекс и динамика — демонстрационные редакторские оценки, не
            live-метрики.
          </p>
        </div>
        <div className="flex items-baseline gap-1 pl-3">
          <strong className="text-xl">{topic.score}</strong>
          <span className="text-[10px] text-gray-500">из 100</span>
        </div>
      </section>
      <section className="mt-7">
        <div className="mb-4 flex items-center gap-2">
          <div className="">
            <div className="flex items-center gap-2">
              <h2 className="mb-1 text-lg">Материалы для редактора</h2>
              <UITag variant="outlined" color="blue">
                5
              </UITag>
            </div>
            <p className="text-xs text-gray-400">
              Откройте первоисточник, прежде чем подтверждать факт.
            </p>
          </div>
        </div>
        <SourceList />
      </section>
    </div>
  );
}

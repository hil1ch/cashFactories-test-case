import { topics } from "../data/topics";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { TopicGrid } from "../components/TopicGrid";
import { SourceList } from "../components/SourceList";
import { QuizList } from "../components/QuizList";
import { UIButton } from "../components/ui/UIButton";
import { PencilSparkles, QuestionMark } from "lucide-react";
import { RotateCcwIcon } from "lucide-react";
import { X } from "lucide-react";
import { UITag } from "../components/ui/UITag";
import { UISwitch } from "../components/ui/UISwitch";
import { Tooltip, FloatButton } from "antd";

export function EditorPage() {
  const {
    activeTopic,
    generation,
    retryGeneration,
    setGeneration,
    averageScore,
    setAdaptive,
  } = useQuizFactory();
  const topic = topics[activeTopic];

  return (
    <div className="mx-auto px-11 pb-5.5 pt-10">
      <div className="mb-4 flex justify-end">
        <UIButton
          onClick={retryGeneration}
          disabled={generation === "loading"}
          size="medium"
        >
          {generation === "loading" ? "Собираем..." : "Создать опросники"}{" "}
          <PencilSparkles size={14} className="self-center" />
        </UIButton>
      </div>
      <section id="topics">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="mb-1 text-lg">Популярные темы</h2>
            <p className="text-xs text-gray-400">
              Выберите тему для просмотра материалов и популярности.
            </p>
          </div>
        </div>
        {generation === "error" && (
          <div className="mb-3 flex items-center gap-2 rounded-md border border-[#f0d7c6] bg-[#fff8f2] p-2 px-3">
            <span>!</span>
            <div className="grid flex-1">
              <b className="text-[9px] text-[#744f3d]">
                Не удалось создать опросники
              </b>
              <small className="text-[8px]">
                Этап генерации не завершён. Ваши материалы и правки сохранены.
              </small>
            </div>
            <UIButton onClick={retryGeneration}>
              Повторить <RotateCcwIcon size={14} />
            </UIButton>
            <UIButton onClick={() => setGeneration("idle")} type="default">
              <X size={14} />
            </UIButton>
          </div>
        )}
        {generation === "success" && (
          <div className="mb-3 flex items-center gap-2 rounded-md border border-gray-200 bg-blue-50 p-2 px-3">
            <span>✓</span>
            <div className="grid flex-1">
              <b className="text-[9px] text-[#4f6440]">
                Пять наборов готовы к редактуре
              </b>
              <small className="text-[8px]">
                Вопросы связаны с источниками. Ваши правки сохранены.
              </small>
            </div>
            <UIButton onClick={() => setGeneration("idle")} type="default">
              <X size={14} />
            </UIButton>
          </div>
        )}
        <TopicGrid />
      </section>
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
      <section className="mt-7" id="quiz-library">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="mb-1 text-lg">Опросники</h2>
              <UITag variant="outlined" color="blue">
                5
              </UITag>
            </div>
            <p className="text-xs text-gray-400">
              Пять разных форматов — одна большая тема.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {averageScore > 0 && (
              <span className="text-[10px] text-gray-500">
                СРЕДНИЙ РЕЗУЛЬТАТ <b className="text-xs">{averageScore}%</b>
              </span>
            )}
            <label className="inline-flex items-center gap-2 text-xs">
              <UISwitch
                onChange={(event) => setAdaptive(event.target.checked)}
                size="medium"
              />
              <span className="text-gray-500">Адаптация</span>
              <Tooltip
                title="Мы даем гарантию до 1 года на комплектующие при условии соблюдения правил эксплуатации, в магазине имеется профессиональный сервисный центр для ремонта любой сложности"
                placement="top"
              >
                <div className="text-sm bg-blue-50 p-2 rounded-lg flex items-center justify-center cursor-pointer">
                  <QuestionMark size={14} />
                </div>
              </Tooltip>
            </label>
          </div>
        </div>
        {generation === "loading" && (
          <div className="mb-3 flex items-center gap-2 rounded-md border border-[#e4e9d8] bg-[#f6f8ef] p-2 px-3 text-[9px] text-[#717a5a]">
            <span className="h-3 w-3 animate-[spin_.8s_linear_infinite] rounded-full border-2 border-[#dfe5d1] border-t-[#7a9151]" />{" "}
            Проверяем источники и формируем пять игровых наборов…
          </div>
        )}
        <QuizList />
      </section>
      <FloatButton.BackTop />
    </div>
  );
}

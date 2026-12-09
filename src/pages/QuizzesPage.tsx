import { useParams } from "react-router";
import { QuizList } from "../components/QuizList";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { UITag } from "../components/ui/UITag";
import { Tooltip } from "antd";
import { UISwitch } from "../components/ui/UISwitch";
import { QuestionMark } from "lucide-react";

export function QuizzesPage() {
  const { quizId } = useParams();
  const { averageScore, setAdaptive } = useQuizFactory();
  return (
    <div className="mx-auto px-11 pb-5.5 pt-10">
      <section className="mb-9 flex items-end justify-between gap-5 max-[720px]:flex-col max-[720px]:items-start">
        <div>
          <h1 className="my-2 text-2xl tracking-[-1px]">
            Мои опросники <span className="text-blue-300">✦</span>
          </h1>
          <p className="text-xs text-gray-400">
            Редактируйте вопросы и управляйте готовностью.
          </p>
        </div>
      </section>
      <section className="mt-7">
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
        <QuizList initialEditId={quizId} />
      </section>
    </div>
  );
}

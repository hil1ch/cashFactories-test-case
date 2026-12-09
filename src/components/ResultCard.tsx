import { useNavigate } from "react-router";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { UIButton } from "./ui/UIButton";
import { ROUTER_PATHS } from "../constants/routes";

export function ResultCard() {
  const {
    runQuestions,
    answers,
    selectedQuiz,
    adaptive,
    difficulty,
    beginQuiz,
  } = useQuizFactory();
  const navigate = useNavigate();
  const score = answers.reduce(
    (total, answer, index) =>
      total + (answer === runQuestions[index]?.answer ? 1 : 0),
    0,
  );

  const replay = () => {
    if (selectedQuiz) beginQuiz(selectedQuiz);
    navigate(`/play/${selectedQuiz?.id}`);
  };

  return (
    <section className="m-auto w-[min(660px,100%)] rounded-xl border border-gray-200 bg-white p-9 text-center">
      <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-[14px] bg-blue-50">
        ✦
      </div>
      <div className="text-[10px] text-gray-500">ИГРА ЗАВЕРШЕНА</div>
      <h1 className="my-2 text-2xl">
        {score === runQuestions.length
          ? "Безупречный раунд!"
          : score > 0
            ? "Хорошая работа!"
            : "Разогрев окончен!"}
      </h1>
      <p className="text-sm">Вы ответили правильно на</p>
      <div className="my-2 text-5xl font-bold text-blue-400">
        {score}
        <span className="text-[23px] text-gray-400">
          {" "}
          / {runQuestions.length}
        </span>
      </div>
      <div className="mx-auto h-2 overflow-hidden rounded bg-white">
        <span
          className="block h-full bg-[#9db85c]"
          style={{
            width: `${runQuestions.length ? (score / runQuestions.length) * 100 : 0}%`,
          }}
        />
      </div>
      <div className="my-6 flex items-center gap-2 rounded-[7px] bg-blue-50 p-3 text-left">
        <span>✦</span>
        <div>
          <span className="block text-sm">
            {adaptive
              ? `Следующая сложность: ${difficulty} / 3`
              : "Адаптация выключена"}
          </span>
          <small className="text-xs text-gray-400">
            {adaptive
              ? "Уровень обновлён на основе ваших ответов."
              : "Включите адаптивный режим в редакторе."}
          </small>
        </div>
      </div>
      <div className="flex justify-center gap-2">
        <UIButton isLink href={ROUTER_PATHS.HOME} type="default">
          К редактору
        </UIButton>
        <UIButton onClick={replay}>
          Сыграть ещё раз <span>↻</span>
        </UIButton>
      </div>
    </section>
  );
}

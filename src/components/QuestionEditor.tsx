import { sourceLinks } from "../data/sourceLinks";
import type { Quiz } from "../types/quiz";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { Link } from "react-router";
import { UIButton } from "./ui/UIButton";

export function QuestionEditor({ quiz }: { quiz: Quiz }) {
  const { updateQuestion, toggleReady } = useQuizFactory();
  return (
    <div className="col-span-full mt-3 mb-px rounded-md border border-gray-200 bg-blue-50 p-3">
      <div className="flex gap-2 pb-2">
        <div>
          <span className="text-xs font-medium">Редактор вопросов</span>
          <p className="text-[10px] text-gray-400">
            Изменения сохраняются автоматически. После правки статус публикации
            сбрасывается.
          </p>
        </div>
      </div>
      {quiz.questions.map((question, questionIndex) => (
        <div
          className="mt-2 rounded-[5px] border border-gray-200 bg-white p-2"
          key={question.id}
        >
          <div className="mb-2 flex justify-between">
            <span className="text-[10px]">ВОПРОС 0{questionIndex + 1}</span>
            <Link
              className="text-[8px]"
              to={sourceLinks[question.source].url}
              target="_blank"
              rel="noreferrer"
            >
              Источник: {sourceLinks[question.source].name} ↗
            </Link>
          </div>
          <textarea
            className="w-full resize-y rounded border border-gray-200 p-2 text-xs"
            aria-label={`Текст вопроса ${questionIndex + 1}`}
            value={question.prompt}
            onChange={(event) =>
              updateQuestion(quiz.id, question.id, {
                prompt: event.target.value,
              })
            }
            rows={2}
          />
          <div className="mt-2 grid grid-cols-2 gap-2">
            {question.options.map((option, optionIndex) => (
              <label className="flex items-center gap-2" key={optionIndex}>
                <span
                  className={`grid h-6 w-6 place-items-center rounded bg-blue-100 text-[10px] ${question.answer === optionIndex ? "bg-[#e8f0db] text-[#63814a]" : ""}`}
                >
                  {String.fromCharCode(65 + optionIndex)}
                </span>
                <input
                  className="h-7 min-w-0 w-full rounded border border-gray-200 px-2 text-[10px]"
                  aria-label={`Вариант ${String.fromCharCode(65 + optionIndex)}`}
                  value={option}
                  onChange={(event) =>
                    updateQuestion(quiz.id, question.id, {
                      options: question.options.map((current, currentIndex) =>
                        currentIndex === optionIndex
                          ? event.target.value
                          : current,
                      ),
                    })
                  }
                />
                <input
                  className="accent-blue-400"
                  type="radio"
                  name={`correct-${question.id}`}
                  checked={question.answer === optionIndex}
                  onChange={() =>
                    updateQuestion(quiz.id, question.id, {
                      answer: optionIndex,
                    })
                  }
                  aria-label={`Правильный ответ: ${option}`}
                />
              </label>
            ))}
          </div>
        </div>
      ))}
      <div className="mt-3 flex items-center justify-between">
        <span className="text-[10px] text-gray-400">
          ✓ Сохранено на этом устройстве
        </span>
        <UIButton
          type={`${quiz.ready ? "default" : "primary"}`}
          onClick={() => toggleReady(quiz.id)}
          size="medium"
        >
          {quiz.ready ? "Снять с готовности" : "✓ Отметить готовым"}
        </UIButton>
      </div>
    </div>
  );
}

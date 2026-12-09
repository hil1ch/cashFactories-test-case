import { useState } from "react";
import { useNavigate } from "react-router";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { QuestionEditor } from "./QuestionEditor";
import { UITag } from "./ui/UITag";
import { UIButton } from "./ui/UIButton";
import type { TopicId } from "../types/topic";

const quizIconClasses: Record<string, string> = {
  sand: "bg-[#f4ede0] text-[#947449]",
  violet: "bg-[#f0edf7] text-[#796a9d]",
  blue: "bg-[#eaf3f5] text-[#558295]",
  rose: "bg-[#f8ecea] text-[#a76969]",
  green: "bg-[#edf3e9] text-[#628261]",
};

export function QuizList({
  initialEditId,
  topicId,
}: {
  initialEditId?: string;
  topicId?: TopicId;
}) {
  const { quizzes, results, beginQuiz } = useQuizFactory();
  const visibleQuizzes = topicId
    ? quizzes.filter((quiz) => quiz.topicId === topicId)
    : quizzes;
  const [editId, setEditId] = useState<string | null>(initialEditId ?? null);
  const navigate = useNavigate();

  const playQuiz = (quizId: string) => {
    const quiz = quizzes.find((item) => item.id === quizId);
    if (!quiz) return;
    beginQuiz(quiz);
    navigate(`/play/${quizId}`);
  };

  return (
    <div className="overflow-hidden rounded-[7px] border border-gray-200 bg-white">
      {visibleQuizzes.map((quiz) => {
        const quizRuns = results.filter((result) => result.quizId === quiz.id);
        return (
          <article
            className="grid min-h-19.5 grid-cols-[39px_minmax(0,1fr)_auto] items-center gap-x-3 border-b border-gray-200 p-3 last:border-b-0"
            key={quiz.id}
          >
            <div
              className={`grid h-9 w-9 place-items-center rounded-lg text-lg ${quizIconClasses[quiz.color]}`}
            >
              {quiz.icon}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h3 className="m-0 text-sm">{quiz.title}</h3>
                <UITag
                  variant="filled"
                  color={`${quiz.ready ? "blue" : "orange"}`}
                  className="text-[10px]! pt-0!"
                >
                  {quiz.ready ? "Готов к публикации" : "Черновик"}
                </UITag>
              </div>
              <p className="mt-1 text-xs text-gray-400">
                {quiz.subtitle} <span>·</span> {quiz.questions.length} вопроса{" "}
                <span>·</span>{" "}
                {quiz.questions.some((question) => question.kind === "image")
                  ? "текст + медиа"
                  : "выбор ответа"}
              </p>
              <div className="mt-2 flex gap-2 text-[10px] text-gray-400">
                <span>
                  {quizRuns.length
                    ? `сыграно ${quizRuns.length} раз`
                    : "ещё не проходили"}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <UIButton
                onClick={() => setEditId(editId === quiz.id ? null : quiz.id)}
                size="medium"
                type="default"
              >
                {editId === quiz.id ? "Закрыть редактор" : "Редактировать"}
              </UIButton>
              <UIButton onClick={() => playQuiz(quiz.id)} size="medium">
                Играть <span>→</span>
              </UIButton>
            </div>
            {editId === quiz.id && <QuestionEditor quiz={quiz} />}
          </article>
        );
      })}
    </div>
  );
}

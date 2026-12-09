import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { GameCard } from "../components/GameCard";
import {
  brandMarkClass,
  gameScreenClass,
  gameTopbarClass,
} from "../style/classes";
import { UIButton } from "../components/ui/UIButton";
import { ROUTER_PATHS } from "../constants/routes";
import { X } from "lucide-react";

export function PlayerPage() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const {
    quizzes,
    activeQuizId,
    beginQuiz,
    runQuestions,
    playIndex,
    finished,
  } = useQuizFactory();
  const quiz = quizzes.find((item) => item.id === quizId);

  useEffect(() => {
    if (quiz && activeQuizId !== quizId) beginQuiz(quiz);
  }, [quiz, activeQuizId, quizId, beginQuiz]);

  useEffect(() => {
    if (finished) navigate(`/play/${quizId}/result`, { replace: true });
  }, [finished, navigate, quizId]);

  if (!quiz)
    return (
      <main className={gameScreenClass}>
        <section className="mx-auto w-[min(460px,100%)] rounded-xl border border-gray-200 bg-white p-9 text-center">
          <h1 className="my-2 text-xl">Опросник не найден</h1>
          <UIButton
            isLink
            href={ROUTER_PATHS.HOME}
            type="default"
            size="medium"
          >
            К редактору
          </UIButton>
        </section>
      </main>
    );
  const question = runQuestions[playIndex];
  if (!question) return null;

  return (
    <main className={gameScreenClass}>
      <header className={gameTopbarClass}>
        <Link
          className="inline-flex items-center gap-2 bg-transparent border-0 p-0 text-2xl font-extrabold"
          to={ROUTER_PATHS.HOME}
        >
          <span className={brandMarkClass}>✳</span>
          quiz
          <span className="font-medium -ml-2">foundry</span>
        </Link>
        <div className="text-sm">
          {quiz.title}
          <span className="text-gray-400"> · {quiz.subtitle}</span>
        </div>
        <UIButton
          isLink
          aria-label="Выйти из викторины"
          href={ROUTER_PATHS.HOME}
          type="text"
        >
          <X size={16} />
        </UIButton>
      </header>
      <GameCard
        question={question}
        number={playIndex + 1}
        total={runQuestions.length}
      />
    </main>
  );
}

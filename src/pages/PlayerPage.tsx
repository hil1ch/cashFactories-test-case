import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { GameCard } from "../components/GameCard";
import { gameScreenClass, gameTopbarClass } from "../style/classes";
import { UIButton } from "../components/ui/UIButton";
import { ROUTER_PATHS } from "../constants/routes";
import { X } from "lucide-react";
import { BrandLink } from "../components/BrandLink";
import { UnavailableCard } from "../components/UnavailableCard";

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
        <UnavailableCard
          title="Опросник не найден"
          widthClass="w-[min(460px,100%)]"
        />
      </main>
    );
  const question = runQuestions[playIndex];
  if (!question) return null;

  return (
    <main className={gameScreenClass}>
      <header className={gameTopbarClass}>
        <BrandLink />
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

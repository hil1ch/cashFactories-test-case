import { Link, useParams } from "react-router";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { ResultCard } from "../components/ResultCard";
import {
  brandMarkClass,
  gameScreenClass,
  gameTopbarClass,
} from "../style/classes";
import { ROUTER_PATHS } from "../constants/routes";
import { UIButton } from "../components/ui/UIButton";

export function ResultPage() {
  const { quizId } = useParams();
  const { selectedQuiz } = useQuizFactory();
  return (
    <main className={`${gameScreenClass} flex flex-col`}>
      <header className={gameTopbarClass}>
        <Link
          className="inline-flex items-center gap-2 bg-transparent border-0 p-0 text-2xl font-extrabold"
          to={ROUTER_PATHS.HOME}
        >
          <span className={brandMarkClass}>✳</span>
          quiz
          <span className="font-medium -ml-2">foundry</span>
        </Link>
      </header>
      {selectedQuiz?.id === quizId ? (
        <ResultCard />
      ) : (
        <section className="mx-auto w-[min(660px,100%)] rounded-xl border border-gray-200 bg-white p-9 text-center">
          <h1 className="my-2 text-xl">Результат недоступен</h1>
          <UIButton
            isLink
            href={ROUTER_PATHS.HOME}
            type="default"
            size="medium"
          >
            К редактору
          </UIButton>
        </section>
      )}
    </main>
  );
}

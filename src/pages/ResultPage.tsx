import { useParams } from "react-router";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { ResultCard } from "../components/ResultCard";
import { gameScreenClass, gameTopbarClass } from "../style/classes";
import { BrandLink } from "../components/BrandLink";
import { UnavailableCard } from "../components/UnavailableCard";

export function ResultPage() {
  const { quizId } = useParams();
  const { selectedQuiz } = useQuizFactory();
  return (
    <main className={`${gameScreenClass} flex flex-col`}>
      <header className={gameTopbarClass}>
        <BrandLink />
      </header>
      {selectedQuiz?.id === quizId ? (
        <ResultCard />
      ) : (
        <UnavailableCard
          title="Результат недоступен"
          widthClass="w-[min(660px,100%)]"
        />
      )}
    </main>
  );
}

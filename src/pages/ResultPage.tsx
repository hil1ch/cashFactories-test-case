import { useNavigate, useParams } from "react-router";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { ResultCard } from "../components/ResultCard";

export function ResultPage() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { resetRun, selectedQuiz } = useQuizFactory();
  return (
    <main className="game-screen result-screen">
      <header className="game-topbar">
        <button
          className="wordmark"
          onClick={() => {
            resetRun();
            navigate("/");
          }}
        >
          <span className="brand-mark">✳</span> quiz<span>foundry</span>
        </button>
        <button
          className="icon-button close-game"
          aria-label="Закрыть результат"
          onClick={() => {
            resetRun();
            navigate("/");
          }}
        >
          ×
        </button>
      </header>
      {selectedQuiz?.id === quizId ? (
        <ResultCard />
      ) : (
        <section className="result-card">
          <h1>Результат недоступен</h1>
          <button className="button-secondary" onClick={() => navigate("/")}>
            К редактору
          </button>
        </section>
      )}
    </main>
  );
}

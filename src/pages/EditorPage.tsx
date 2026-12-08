import { topics } from "../data/topics";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { TopicGrid } from "../components/TopicGrid";
import { SourceList } from "../components/SourceList";
import { QuizList } from "../components/QuizList";

export function EditorPage() {
  const {
    activeTopic,
    generation,
    retryGeneration,
    setGeneration,
    averageScore,
    adaptive,
    setAdaptive,
  } = useQuizFactory();
  const topic = topics[activeTopic];

  return (
    <div className="content">
      <section className="welcome-row">
        <div>
          <div className="eyebrow mb-5">ВТОРНИК, 08 ДЕКАБРЯ 2026</div>
        </div>
        <button
          className="button-primary generate-top"
          onClick={retryGeneration}
          disabled={generation === "loading"}
        >
          <span>✦</span>{" "}
          {generation === "loading" ? "Собираем..." : "Создать опросники"}{" "}
          <span className="button-arrow">↗</span>
        </button>
      </section>
      <section className="trending-section" id="topics">
        <div className="section-heading">
          <div>
            <div className="section-title-row">
              <h2>Темы на волне</h2>
              <span className="live-tag">
                <i /> КУРАТОРСКАЯ ПОДБОРКА
              </span>
            </div>
            <p>Выберите тему для просмотра материалов и популярности.</p>
          </div>
        </div>
        {generation === "error" && (
          <div className="error-banner">
            <span>!</span>
            <div>
              <b>Не удалось создать опросники</b>
              <small>
                Этап генерации не завершён. Ваши материалы и правки сохранены.
              </small>
            </div>
            <button onClick={retryGeneration}>Повторить ↻</button>
            <button
              className="dismiss-error"
              onClick={() => setGeneration("idle")}
            >
              ×
            </button>
          </div>
        )}
        {generation === "success" && (
          <div className="success-banner">
            <span>✓</span>
            <div>
              <b>Пять наборов готовы к редактуре</b>
              <small>
                Вопросы связаны с источниками. Ваши правки сохранены.
              </small>
            </div>
            <button
              className="dismiss-error"
              onClick={() => setGeneration("idle")}
            >
              ×
            </button>
          </div>
        )}
        <TopicGrid />
      </section>
      <section className="topic-insight">
        <div className="insight-icon">✳</div>
        <div className="insight-copy">
          <div className="insight-label">ПОЧЕМУ ЭТА ТЕМА ПОПУЛЯРНА</div>
          <p>{topic.description}</p>
          <small>
            Индекс и динамика — демонстрационные редакторские оценки, не
            live-метрики.
          </small>
        </div>
        <div className="insight-score">
          <strong>{topic.score}</strong>
          <span>из 100</span>
        </div>
      </section>
      <section className="source-section">
        <div className="section-heading compact-heading">
          <div>
            <h2>Материалы для редактора</h2>
            <p>Откройте первоисточник, прежде чем подтверждать факт.</p>
          </div>
          <span className="source-count">05 ИСТОЧНИКОВ</span>
        </div>
        <SourceList />
      </section>
      <section className="quiz-section" id="quiz-library">
        <div className="section-heading">
          <div>
            <div className="section-title-row">
              <h2>Опросники</h2>
              <span className="quiz-total">5</span>
            </div>
            <p>Пять разных форматов — одна большая тема.</p>
          </div>
          <div className="quiz-heading-actions">
            {averageScore > 0 && (
              <span className="player-metric">
                СРЕДНИЙ РЕЗУЛЬТАТ <b>{averageScore}%</b>
              </span>
            )}
            <label className="adaptive-toggle">
              <input
                type="checkbox"
                checked={adaptive}
                onChange={(event) => setAdaptive(event.target.checked)}
              />
              <span className="toggle-track" />
              <span>Адаптация</span>
            </label>
          </div>
        </div>
        {generation === "loading" && (
          <div className="loading-banner">
            <span className="spinner" /> Проверяем источники и формируем пять
            игровых наборов…
          </div>
        )}
        <QuizList />
      </section>
      <footer className="page-footer">
        <span>
          QUIZFOUNDRY <i>✳</i>
        </span>
        <span>Создавайте игры, опираясь на факты.</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Наверх ↑
        </button>
      </footer>
    </div>
  );
}

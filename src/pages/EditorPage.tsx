import { topics } from "../data/topics";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { TopicGrid } from "../components/TopicGrid";
import { QuizList } from "../components/QuizList";
import { UIButton } from "../components/ui/UIButton";
import { PencilSparkles } from "lucide-react";
import { RotateCcwIcon } from "lucide-react";
import { X } from "lucide-react";
import { FloatButton } from "antd";
import { PageContainer } from "../components/PageContainer";
import { TopicInsight } from "../components/TopicInsight";
import { SourceSection } from "../components/SourceSection";
import { QuizSectionHeader } from "../components/QuizSectionHeader";

export function EditorPage() {
  const {
    activeTopic,
    quizzes,
    generation,
    retryGeneration,
    setGeneration,
    averageScore,
    setAdaptive,
  } = useQuizFactory();
  const topic = topics[activeTopic];
  const topicQuizCount = quizzes.filter(
    (quiz) => quiz.topicId === topic.id,
  ).length;

  return (
    <PageContainer className="pb-5.5">
      <div className="mb-4 flex justify-end">
        <UIButton
          onClick={retryGeneration}
          disabled={generation === "loading"}
          size="medium"
        >
          {generation === "loading" ? "Собираем..." : "Создать опросники"}{" "}
          <PencilSparkles size={14} className="self-center" />
        </UIButton>
      </div>
      <section id="topics">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="mb-1 text-lg">Популярные темы</h2>
            <p className="text-xs text-gray-400">
              Выберите тему для просмотра материалов и популярности.
            </p>
          </div>
        </div>
        {generation === "error" && (
          <div className="mb-3 flex items-center gap-2 rounded-md border border-[#f0d7c6] bg-[#fff8f2] p-2 px-3">
            <span>!</span>
            <div className="grid flex-1">
              <b className="text-xs text-[#744f3d] mb-1">
                Не удалось создать опросники
              </b>
              <small className="text-[10px]">
                Этап генерации не завершён. Ваши материалы и правки сохранены.
              </small>
            </div>
            <UIButton onClick={retryGeneration} size="medium">
              <span>Повторить</span>{" "}
              <RotateCcwIcon size={14} className="self-center" />
            </UIButton>
            <UIButton
              onClick={() => setGeneration("idle")}
              type="default"
              size="medium"
            >
              <X size={14} />
            </UIButton>
          </div>
        )}
        {generation === "success" && (
          <div className="mb-3 flex items-center gap-2 rounded-md border border-gray-200 bg-blue-50 p-2 px-3">
            <span>✓</span>
            <div className="grid flex-1">
              <b className="text-xs mb-1">Наборы готовы к редактуре</b>
              <small className="text-[10px]">
                Вопросы связаны с источниками. Ваши правки сохранены.
              </small>
            </div>
            <UIButton
              onClick={() => setGeneration("idle")}
              type="default"
              size="medium"
            >
              <X size={14} />
            </UIButton>
          </div>
        )}
        <TopicGrid />
      </section>
      <TopicInsight
        topic={topic}
        note="Индекс и динамика — демонстрационные редакторские оценки, не live-метрики."
      />
      <SourceSection
        description="Откройте первоисточник, прежде чем подтверждать факт."
        topicId={topic.id}
      />
      <section className="mt-7" id="quiz-library">
        <QuizSectionHeader
          averageScore={averageScore}
          quizCount={topicQuizCount}
          description="Опросники по выбранной теме."
          onAdaptiveChange={setAdaptive}
        />
        {generation === "loading" && (
          <div className="mb-3 flex items-center gap-2 rounded-md border border-[#e4e9d8] bg-[#f6f8ef] p-2 px-3 text-[9px] text-[#717a5a]">
            <span className="h-3 w-3 animate-[spin_.8s_linear_infinite] rounded-full border-2 border-[#dfe5d1] border-t-[#7a9151]" />{" "}
            Проверяем источники и формируем игровые наборы…
          </div>
        )}
        <QuizList topicId={topic.id} />
      </section>
      <FloatButton.BackTop />
    </PageContainer>
  );
}

import { TopicGrid } from "../components/TopicGrid";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { topics } from "../data/topics";
import { PageContainer } from "../components/PageContainer";
import { PageIntro } from "../components/PageIntro";
import { TopicInsight } from "../components/TopicInsight";
import { SourceSection } from "../components/SourceSection";

export function TopicsPage() {
  const { activeTopic } = useQuizFactory();
  const topic = topics[activeTopic];
  return (
    <PageContainer className="pb-5">
      <PageIntro
        title="Популярные темы"
        description="Выберите любую тему и проверьте исходные материалы."
      />
      <TopicGrid />
      <TopicInsight
        topic={topic}
        note="Индекс и динамика — демонстрационные редакторские оценки, не live-метрики."
      />
      <SourceSection
        description="Откройте первоисточник, прежде чем подтверждать факт."
        topicId={topic.id}
      />
    </PageContainer>
  );
}

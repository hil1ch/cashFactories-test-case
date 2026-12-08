import { TopicGrid } from '../components/TopicGrid'
import { SourceList } from '../components/SourceList'
import { useQuizFactory } from '../hooks/useQuizFactory'
import { topics } from '../data/topics'

export function TopicsPage() {
  const { activeTopic } = useQuizFactory()
  const topic = topics[activeTopic]
  return (
    <div className="content">
      <section className="welcome-row"><div><div className="eyebrow">ПОПУЛЯРНЫЕ ТЕМЫ</div><h1>Темы на волне <span>✦</span></h1><p>Выберите любую тему и проверьте исходные материалы.</p></div></section>
      <TopicGrid />
      <section className="topic-insight"><div className="insight-icon">✳</div><div className="insight-copy"><div className="insight-label">ПОЧЕМУ ЭТА ТЕМА ПОПУЛЯРНА</div><p>{topic.description}</p><small>Индекс и динамика — демонстрационные редакторские оценки.</small></div><div className="insight-score"><strong>{topic.score}</strong><span>из 100</span></div></section>
      <section className="source-section"><div className="section-heading compact-heading"><div><h2>Материалы для редактора</h2><p>Все факты имеют проверяемые первоисточники.</p></div><span className="source-count">05 ИСТОЧНИКОВ</span></div><SourceList /></section>
    </div>
  )
}

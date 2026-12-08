import { topics } from "../data/topics";
import { useQuizFactory } from "../hooks/useQuizFactory";

export function TopicGrid() {
  const { activeTopic, setActiveTopic } = useQuizFactory();
  return (
    <div className="topic-grid">
      {topics.map((item, index) => (
        <button
          key={item.title}
          className={`topic-card ${activeTopic === index ? "topic-active" : ""}`}
          onClick={() => setActiveTopic(index)}
          title={`Выбрать тему: ${item.title}`}
        >
          <div
            className="topic-image"
            style={{
              backgroundImage: `linear-gradient(180deg, transparent 30%, rgba(12, 14, 23, .79) 100%), url("${item.image}")`,
            }}
          >
            <span className="topic-category">{item.category}</span>
            <span className="topic-score">
              <b>{item.score}</b>
              <small>ИНДЕКС</small>
            </span>
            <div className="topic-image-title">{item.title}</div>
          </div>
          <div className="topic-meta">
            <span>
              <i>↗</i> {item.delta} за неделю
            </span>
            <span>{item.sources} источника</span>
          </div>
        </button>
      ))}
    </div>
  );
}

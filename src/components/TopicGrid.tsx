import { WORD_DECLENSIONS } from "../constants/wordDeclensions";
import { topics } from "../data/topics";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { getDeclension } from "../utils/getDeclension";

export function TopicGrid() {
  const { activeTopic, setActiveTopic } = useQuizFactory();
  return (
    <div className="grid grid-cols-3 gap-3">
      {topics.map((item, index) => (
        <button
          key={item.title}
          className={`min-w-0 overflow-hidden rounded-lg border bg-white p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${
            activeTopic === index ? "border-blue-300" : "border-gray-200"
          }`}
          onClick={() => setActiveTopic(index)}
          title={`Выбрать тему: ${item.title}`}
        >
          <div
            className="relative h-31 bg-[#282c25] bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(180deg, transparent 30%, rgba(12, 14, 23, .79) 100%), url("${item.image}")`,
            }}
          >
            <span className="absolute left-2 top-2 rounded-[3px] border border-gray-400 bg-[#161a1c88] px-2 py-1 text-[7px] text-white">
              {item.category}
            </span>
            <span className="absolute right-2 top-2 flex flex-col items-end text-white">
              <b className="text-lg">{item.score}</b>
              <small className="text-[8px]">ИНДЕКС</small>
            </span>
            <div className="absolute bottom-3 left-3 text-base font-bold text-white">
              {item.title}
            </div>
          </div>
          <div className="flex h-8 items-center justify-end px-2 text-[10px] text-gray-400">
            <span>{getDeclension(Number(item.sources), WORD_DECLENSIONS)}</span>
          </div>
        </button>
      ))}
    </div>
  );
}

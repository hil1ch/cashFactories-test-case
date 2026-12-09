import type { Topic } from "../data/topics";

export function TopicInsight({
  topic,
  note,
}: {
  topic: Topic;
  note: string;
}) {
  return (
    <section className="mt-3 flex items-center gap-3 rounded-[7px] border border-gray-200 bg-blue-50 px-3 py-3">
      <div className="grid h-7 w-7 flex-[0_0_30px] place-items-center rounded-[7px] bg-blue-100 text-black">
        ✳
      </div>
      <div className="flex-1">
        <div className="text-[10px] font-bold">ПОЧЕМУ ЭТА ТЕМА ПОПУЛЯРНА</div>
        <p className="mb-3 text-[10px] text-gray-500">{topic.description}</p>
        <p className="text-[10px] text-gray-500">{note}</p>
      </div>
      <div className="flex items-baseline gap-1 pl-3">
        <strong className="text-xl">{topic.score}</strong>
        <span className="text-[10px] text-gray-500">из 100</span>
      </div>
    </section>
  );
}

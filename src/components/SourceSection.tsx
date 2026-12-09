import { UITag } from "./ui/UITag";
import { SourceList } from "./SourceList";
import type { TopicId } from "../types/topic";
import { getSourcesForTopic } from "../data/sourceLinks";

export function SourceSection({
  description,
  topicId,
}: {
  description: string;
  topicId: TopicId;
}) {
  const sourceCount = getSourcesForTopic(topicId).length;

  return (
    <section className="mt-7">
      <div className="mb-4">
        <div className="flex items-center gap-2">
          <h2 className="mb-1 text-lg">Материалы для редактора</h2>
          <UITag variant="outlined" color="blue">
            {sourceCount}
          </UITag>
        </div>
        <p className="text-xs text-gray-400">{description}</p>
      </div>
      <SourceList topicId={topicId} />
    </section>
  );
}

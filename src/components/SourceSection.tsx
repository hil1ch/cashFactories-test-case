import { UITag } from "./ui/UITag";
import { SourceList } from "./SourceList";

export function SourceSection({ description }: { description: string }) {
  return (
    <section className="mt-7">
      <div className="mb-4">
        <div className="flex items-center gap-2">
          <h2 className="mb-1 text-lg">Материалы для редактора</h2>
          <UITag variant="outlined" color="blue">
            5
          </UITag>
        </div>
        <p className="text-xs text-gray-400">{description}</p>
      </div>
      <SourceList />
    </section>
  );
}

import { Tooltip } from "antd";
import { QuestionMark } from "lucide-react";
import { UISwitch } from "./ui/UISwitch";
import { UITag } from "./ui/UITag";

export function QuizSectionHeader({
  averageScore,
  quizCount,
  description,
  onAdaptiveChange,
}: {
  averageScore: number;
  quizCount: number;
  description: string;
  onAdaptiveChange: (enabled: boolean) => void;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <div className="flex items-center gap-2">
          <h2 className="mb-1 text-lg">Опросники</h2>
          <UITag variant="outlined" color="blue">
            {quizCount}
          </UITag>
        </div>
        <p className="text-xs text-gray-400">{description}</p>
      </div>
      <div className="flex items-center gap-3">
        {averageScore > 0 && (
          <span className="text-[10px] text-gray-500">
            СРЕДНИЙ РЕЗУЛЬТАТ <b className="text-xs">{averageScore}%</b>
          </span>
        )}
        <label className="inline-flex items-center gap-2 text-xs">
          <UISwitch
            onChange={onAdaptiveChange}
            size="medium"
          />
          <span className="text-gray-500">Адаптация</span>
          <Tooltip
            title="Сложность следующих игр меняется по результатам: идеальный раунд повышает её, а ноль правильных ответов — снижает. Вопросы ближе к текущему уровню показываются раньше."
            placement="top"
          >
            <div className="flex cursor-pointer items-center justify-center rounded-lg bg-blue-50 p-2 text-sm">
              <QuestionMark size={14} />
            </div>
          </Tooltip>
        </label>
      </div>
    </div>
  );
}

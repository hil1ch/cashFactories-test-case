import { Link } from "react-router";
import { sourceLinks } from "../data/sourceLinks";

export function SourceList() {
  return (
    <div className="overflow-hidden rounded-[7px] border border-gray-200 bg-white">
      {Object.entries(sourceLinks).map(([id, source], index) => (
        <Link
          className="flex min-h-10 items-center gap-3 border-b border-gray-200 px-3 py-3 text-inherit no-underline last:border-b-0"
          key={id}
          to={source.url}
          target="_blank"
          rel="noreferrer"
        >
          <span className="grid h-8 w-8 place-items-center rounded-[5px] bg-blue-50 text-xs text-gray-500">
            0{index + 1}
          </span>
          <span className="flex flex-1 items-baseline gap-4">
            <b className="text-xs text-gray-700">{source.name}</b>
            <p className="text-[10px] text-gray-500">{source.kind}</p>
          </span>
        </Link>
      ))}
    </div>
  );
}

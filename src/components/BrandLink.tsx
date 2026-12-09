import { Link } from "react-router";
import { ROUTER_PATHS } from "../constants/routes";
import { brandMarkClass } from "../style/classes";

export function BrandLink() {
  return (
    <Link
      className="inline-flex items-center gap-2 border-0 bg-transparent p-0 text-2xl font-extrabold"
      to={ROUTER_PATHS.HOME}
    >
      <span className={brandMarkClass}>✳</span>
      quiz
      <span className="-ml-2 font-medium">foundry</span>
    </Link>
  );
}

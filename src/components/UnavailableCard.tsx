import { UIButton } from "./ui/UIButton";
import { ROUTER_PATHS } from "../constants/routes";

export function UnavailableCard({
  title,
  widthClass,
}: {
  title: string;
  widthClass: string;
}) {
  return (
    <section
      className={`mx-auto rounded-xl border border-gray-200 bg-white p-9 text-center ${widthClass}`}
    >
      <h1 className="my-2 text-xl">{title}</h1>
      <UIButton isLink href={ROUTER_PATHS.HOME} type="default" size="medium">
        К редактору
      </UIButton>
    </section>
  );
}

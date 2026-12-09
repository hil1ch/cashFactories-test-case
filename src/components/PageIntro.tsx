export function PageIntro({
  title,
  description,
  className = "mb-8.75",
}: {
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <section className={`${className} flex items-end justify-between gap-5`}>
      <div>
        <h1 className="my-2 text-2xl tracking-[-1px]">
          {title} <span className="text-blue-300">✦</span>
        </h1>
        <p className="text-xs text-gray-400">{description}</p>
      </div>
    </section>
  );
}

import type { PropsWithChildren } from "react";

export function PageContainer({
  children,
  className = "",
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={`mx-auto px-11 pt-10 ${className}`}>
      {children}
    </div>
  );
}

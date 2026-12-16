import { type ReactNode } from "react";

export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  if (!className) {
    return <>{children}</>;
  }

  return <div className={className}>{children}</div>;
}

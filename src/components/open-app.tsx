import type { ReactNode } from "react";
import { APP_URL, copy } from "@/content/copy";

export function OpenAppLink({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a className={className} href={APP_URL} target="_blank" rel="noopener noreferrer">
      {children ?? copy.actions.openApp}
      <span className="sr-only"> {copy.actions.opensNewTab}</span>
    </a>
  );
}

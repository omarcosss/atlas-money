import "./AIInsightCard.css";

import {
  CheckSquareIcon,
  WarningDiamondIcon,
} from "@phosphor-icons/react";
import type { ReactNode } from "react";

interface AIInsightCardProps {
  title?: string;
  type?: "success" | "warning" | "info" | "motivation";
  icon?: ReactNode;
  children: ReactNode;
}

const icons: Partial<Record<NonNullable<AIInsightCardProps["type"]>, ReactNode>> = {
  success: <CheckSquareIcon size={32} weight="bold" />,
  warning: <WarningDiamondIcon size={32} weight="bold" />,
};

export function AIInsightCard({
  title,
  type = "info",
  icon,
  children,
}: AIInsightCardProps) {
  if (type === "motivation") {
    return (
      <section className="my-8 w-full">
        <article className="motivation-card flex flex-col gap-2 rounded-2xl p-6">
          {title && <h3 className="text-base font-bold">{title}</h3>}

          <div className="leading-relaxed italic">
            {children}
          </div>
        </article>
      </section>
    );
  }

  return (
    <section className="flex w-full flex-col gap-4">
      <article className="aicard flex flex-col gap-6 rounded-2xl p-6">
        <header className={`header ${type} flex flex-col gap-3`}>
          {icon ?? icons[type]}
          {title && <h3 className="text-lg font-bold">{title}</h3>}
        </header>

        <div
          className={`flex w-full flex-col ${
            type === "info" ? "gap-5" : "gap-3"
          } text-left text-sm leading-relaxed text-gray-700`}
        >
          {children}
        </div>
      </article>
    </section>
  );
}
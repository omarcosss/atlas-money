import "./HistoryCard.css";

import { TrashIcon } from "@phosphor-icons/react";
import { DialogTrigger } from "react-aria-components";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/shared/Button/Button";
import { Popover } from "@/components/shared/Popover/Popover";
import { Tag, TagGroup } from "@/components/shared/TagGroup/TagGroup";

interface HistoryCardProps {
  simId: string;
  goalTitle: string;
  goalCost: string;
  goalTime: string;
  statusText: string;
  onDelete: (id: string) => void;
}

const formatMoney = (value: number | string) => {
  const num =
    typeof value === "string"
      ? Number(value.replace(/\./g, "").replace(",", "."))
      : value;

  return num.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

const dangerStyle = {
  "--tint": "var(--red)",
} as React.CSSProperties & Record<"--tint", string>;

export function HistoryCard({
  simId,
  goalTitle,
  goalCost,
  goalTime,
  statusText,
  onDelete,
}: HistoryCardProps) {
  const navigate = useNavigate();

  return (
    <article className="history-card flex flex-col gap-5 rounded-2xl border border-gray-200 p-5">
      <header className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-bold text-gray-800">{goalTitle}</h3>

          <span className="text-sm text-gray-500">
            R$ {formatMoney(goalCost)} • {goalTime} meses
          </span>
        </div>

        <TagGroup>
          <Tag>{statusText}</Tag>
        </TagGroup>
      </header>
      <div className="h-full" />

      <hr className="border-gray-100" />

      <footer className="flex items-center justify-between">
        <DialogTrigger>
          <Button aria-label="Excluir" style={dangerStyle}>
            <TrashIcon size={20} weight="bold" />
          </Button>

          <Popover>
            <Button
              aria-label="Confirmar exclusão"
              style={dangerStyle}
              onPress={() => onDelete(simId)}
            >
              Excluir simulação
            </Button>
          </Popover>
        </DialogTrigger>

        <Button
          variant="primary"
          onPress={() => navigate(`/resultado/${simId}`)}
        >
          Detalhes
        </Button>
      </footer>
    </article>
  );
}
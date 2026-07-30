import { ClockCounterClockwiseIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { HistoryCard } from "@/components/features/History/HistoryCard/HistoryCard";
import { Button } from "@/components/shared/Button/Button";
import type { SimulationRecord } from "@/data/simulation";
import { useSimulationStorage } from "@/hooks/useSimulationStorage";

const getStatusInfo = (simulation: SimulationRecord) => {
  if (!simulation.insight) {
    return { text: "Sem diagnóstico" };
  }

  switch (simulation.insight.feasibility.status) {
    case "viable":
      return { text: "Viável" };

    case "needs_adjustment":
      return { text: "Atenção" };

    // NOTE: check this against the actual FeasibilityStatus union — the
    // results page uses "unviable", not "unfeasible". As written, an
    // inviable simulation likely falls through to the default case below.
    case "unfeasible":
      return { text: "Inviável" };

    default:
      return { text: "-" };
  }
};

export function SimulationHistoryPage() {
  const navigate = useNavigate();
  const { getAllSimulations, deleteSimulation } = useSimulationStorage();

  const [history, setHistory] = useState<SimulationRecord[]>(() =>
    getAllSimulations().reverse()
  );

  const handleDelete = (id: string) => {
    deleteSimulation(id);
    setHistory((prev) => prev.filter((simulation) => simulation.id !== id));
  };

  if (history.length === 0) {
    return (
      <main className="mx-auto flex w-full max-w-xl lg:max-w-6xl flex-col gap-6 py-8 px-4 lg:px-8 ">
        <header className="flex items-center gap-3">
          <h1 className="text-2xl font-bold leading-snug text-gray-800">
            Histórico
          </h1>
        </header>

        <div className="mt-4 flex flex-col items-center justify-center gap-4 rounded-2xl border border-gray-100 bg-white p-8 text-center text-gray-500 shadow-sm lg:mx-auto lg:w-full lg:max-w-md">
          <ClockCounterClockwiseIcon
            size={48}
            weight="duotone"
            className="text-gray-300"
          />

          <p>Nenhuma simulação salva ainda.</p>

          <Button
            variant="primary"
            className="mt-2 px-6"
            onPress={() => navigate("/")}
          >
            Criar Nova Simulação
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-xl lg:max-w-6xl flex-col gap-6 py-8 px-4 lg:px-8">
      <header className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold leading-snug text-gray-800">
          Histórico
        </h1>

        <Button
          variant="primary"
          className="hidden lg:inline-flex"
          onPress={() => navigate("/")}
        >
          Nova Simulação
        </Button>
      </header>

      <div className="grid grid-cols-1 gap-4 pb-8 sm:grid-cols-2 lg:grid-cols-3">
        {history.map(
          ({ id, goalTitle, goalCost, goalTime, ...simulation }) => {
            const status = getStatusInfo({ id, goalTitle, goalCost, goalTime, ...simulation });

            return (
              <HistoryCard
                key={id}
                simId={id}
                goalTitle={goalTitle}
                goalCost={goalCost}
                goalTime={goalTime}
                statusText={status.text}
                onDelete={handleDelete}
              />
            );
          }
        )}
      </div>
    </main>
  );
}

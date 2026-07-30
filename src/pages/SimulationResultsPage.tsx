import { TargetIcon } from "@phosphor-icons/react";
import { useParams } from "react-router-dom";

import { AIInsightCard } from "@/components/features/Simulation/AIInsightCard/AIInsightCard";
import { SimulationChat } from "@/components/features/Simulation/SimulationChat/SimulationChat";
import { ThinkingText } from "@/components/features/Simulation/ThinkingText/ThinkingText";
import { Error } from "@/components/shared/Error/Error";
import { Meter } from "@/components/shared/Meter/Meter";
import { ProgressBar } from "@/components/shared/ProgressBar/ProgressBar";
import { useInsight } from "@/hooks/useInsight";
import { useSimulationStorage } from "@/hooks/useSimulationStorage";

const BRAND = "#004EDB";

const parseMoney = (value: string) =>
  Number(value.replace(/\./g, "").replace(",", "."));

const formatMoney = (value: number) =>
  value.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

type FeasibilityStatus = "viable" | "needs_adjustment" | "unviable";

const STATUS_MAP: Record<
  FeasibilityStatus,
  { label: string; value: string; color: string }
> = {
  viable: { label: "Viável", value: "Bom", color: "text-teal-600" },
  needs_adjustment: { label: "Atenção", value: "Médio", color: "text-yellow-600" },
  unviable: { label: "Inviável", value: "Crítico", color: "text-red-600" },
};

function getStatusBadge(status?: FeasibilityStatus) {
  if (!status) return { label: "Calculando...", value: "-", color: "text-gray-500" };
  return STATUS_MAP[status] ?? STATUS_MAP.unviable;
}

/** One Renda / Despesas / Capacidade figure, with the dividers handled by the parent. */
function StatBlock({ label, amount }: { label: string; amount: number }) {
  return (
    <div className="flex flex-col">
      <span className="mb-1">{label}</span>
      <span className="font-semibold text-gray-800">R$ {formatMoney(amount)}</span>
    </div>
  );
}

function SummaryCard({
  income,
  expenses,
  capacity,
}: {
  income: number;
  expenses: number;
  capacity: number;
}) {
  return (
    <div className="aicard bg-white rounded-2xl p-5 flex items-center justify-between text-xs text-gray-500">
      <StatBlock label="Renda" amount={income} />
      <div className="w-px h-8 bg-gray-200" />
      <StatBlock label="Despesas" amount={expenses} />
      <div className="w-px h-8 bg-gray-200" />
      <StatBlock label="Capacidade" amount={capacity} />
    </div>
  );
}

function GoalCard({
  title,
  cost,
  months,
  monthlyContribution,
}: {
  title: string;
  cost: number;
  months: string;
  monthlyContribution: number;
}) {
  return (
    <div className="aicard bg-white rounded-2xl p-6 flex flex-col gap-5">
      <div className="flex items-center gap-2 font-bold text-lg" style={{ color: BRAND }}>
        <TargetIcon weight="bold" size={24} />
        <span>{title}</span>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-gray-400 text-sm">Custo</span>
        <span className="font-bold text-2xl text-gray-900">R$ {formatMoney(cost)}</span>
      </div>

      <div className="flex justify-between items-end text-sm">
        <div className="flex flex-col gap-1">
          <span className="text-gray-400">Prazo</span>
          <span className="text-gray-800 font-medium">{months} meses</span>
        </div>
        <div className="flex flex-col gap-1 text-right">
          <span className="text-gray-400">Aporte mensal</span>
          <span className="text-gray-800 font-medium">
            R$ {formatMoney(monthlyContribution)} por mês
          </span>
        </div>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl p-8 flex flex-col items-center gap-6 animate-pulse w-full">
      <div className="w-6 h-6 bg-gray-200 rounded" />
      <div className="w-1/2 h-5 bg-gray-200 rounded" />
      <div className="w-full flex flex-col gap-3">
        <div className="w-full h-4 bg-gray-200 rounded" />
        <div className="w-5/6 h-4 bg-gray-200 rounded" />
        <div className="w-4/5 h-4 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

function InsightsSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <SkeletonCard />
      <SkeletonCard />
      <div className="flex flex-col gap-4">
        <div className="w-1/3 h-6 bg-gray-200 rounded animate-pulse" />
        <div className="bg-white rounded-2xl p-6 flex flex-col gap-4 animate-pulse">
          <div className="w-full h-4 bg-gray-200 rounded" />
          <div className="w-full h-4 bg-gray-200 rounded" />
          <div className="w-3/4 h-4 bg-gray-200 rounded" />
        </div>
      </div>
    </div>
  );
}

export function SimulationResultsPage() {
  const { id } = useParams<{ id: string }>();
  const { getFormData } = useSimulationStorage();
  const { insight, isLoading, error, fetchInsight } = useInsight(id || "");

  const data = id ? getFormData(id) : null;

  if (!data) {
    return <div className="p-8 text-center text-gray-500">Simulação não encontrada.</div>;
  }

  const incomeNum = parseMoney(data.income);
  const expensesNum =
    parseMoney(data.expenses) +
    (data.hasLoans === "yes" && data.loanAmount ? parseMoney(data.loanAmount) : 0);
  const capacityNum = incomeNum - expensesNum;

  const score = insight ? Math.min(100, Math.max(0, insight.feasibility.score)) : 0;
  const badge = getStatusBadge(insight?.feasibility.status as FeasibilityStatus | undefined);

  const goalCostNum = parseMoney(data.goalCost);
  const goalTimeNum = Number(data.goalTime) || 1;
  const monthlyContributionNum = goalCostNum / goalTimeNum;

  return (
    <main className="w-full max-w-xl lg:max-w-6xl mx-auto py-8 px-4 lg:px-8 relative">
      {/*
        Mobile: everything stacks in source order (flex-col).
        Desktop (lg+): two columns — a sticky left rail for the diagnosis/
        summary/goal, and a right column for insights + chat, width-capped
        so paragraph text doesn't stretch edge to edge.
      */}
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[380px_1fr] lg:items-start lg:gap-10">
        <div className="flex flex-col gap-6 lg:sticky lg:top-8">
          {isLoading ? (
            <div className="flex flex-col gap-2 justify-center my-4">
              <ThinkingText />
              <ProgressBar isIndeterminate />
            </div>
          ) : (
            <header className="flex flex-col gap-6">
              <h1 className="text-xl text-gray-700 font-medium leading-snug">
                Seu diagnóstico financeiro
              </h1>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-semibold ${badge.color}`}>{badge.label}</span>
                  <span className="text-xs text-gray-400">
                    {insight ? `Pontuação ${score}/100` : "Pontuação -/100"}
                  </span>
                </div>
                <Meter
                  label={badge.value}
                  value={score}
                  valueLabel={insight ? `Pontuação ${score}/100` : "Pontuação -/100"}
                />
                <p className="text-gray-600 text-sm text-center leading-relaxed">
                  {insight
                    ? insight.feasibility.content
                    : "Analisando a viabilidade do seu plano com IA..."}
                </p>
              </div>

              <SummaryCard income={incomeNum} expenses={expensesNum} capacity={capacityNum} />
            </header>
          )}

          {/* Goal card is always visible since it uses static form data, not the AI insight */}
          <GoalCard
            title={data.goalTitle}
            cost={goalCostNum}
            months={data.goalTime}
            monthlyContribution={monthlyContributionNum}
          />
        </div>

        <div className="flex flex-col gap-4 lg:max-w-2xl">
          {isLoading ? (
            <InsightsSkeleton />
          ) : error ? (
            <Error simulationId={id || ""} message={error} onRetry={() => fetchInsight(id || "")} />
          ) : insight ? (
            <>
              <AIInsightCard type="success" title="Sugestões de Orçamento">
                <ul className="list-disc list-inside space-y-1">
                  {insight.suggestions.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </AIInsightCard>

              <AIInsightCard type="warning" title="Dicas de Renda Extra">
                <ul className="list-disc list-inside space-y-1">
                  {insight.extraIncome.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </AIInsightCard>

              <AIInsightCard type="info" title="Diagnóstico">
                <p>{insight.diagnosis.content}</p>
              </AIInsightCard>

              <AIInsightCard type="info" title="Próximos passos (Investimentos)">
                <ol className="list-decimal list-inside space-y-1">
                  {insight.investment.items.map((item, idx) => (
                    <li key={idx}>
                      <span className="pl-2">{item}</span>
                    </li>
                  ))}
                </ol>
              </AIInsightCard>

              <AIInsightCard type="motivation" title="Para você:">
                {insight.motivation.content}
              </AIInsightCard>

              {id && <SimulationChat simulationId={id} />}
            </>
          ) : null}
        </div>
      </div>
    </main>
  );
}

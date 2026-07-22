import { Card } from "@/components/shared/Card";
import { PageHero } from "@/components/shared/PageHero";
import type { SimulationFormData } from "@/data/simulation";
import { CalendarHeartIcon, TargetIcon } from "@phosphor-icons/react";

const mock: SimulationFormData = {
  income: "5.000,00",
  expenses: "3.000,00",
  hasLoans: "no",
  loanAmount: "",
  goalType: "travel",
  customGoalTitle: "",
  goalCost: "10.000,00",
  goalTime: "12"
}

const goalLabels: Record<string, string> = {
  custom: "Personalizar",
  travel: "Viagem",
  house: "Casa",
  car: "Carro",
  education: "Educação",
  emergencies: "Emergências",
};

export function SimulationResultsPage() {
  const data: SimulationFormData = mock
  
  const goalSubtitle = data.goalType === 'custom' && data.customGoalTitle 
    ? data.customGoalTitle 
    : goalLabels[data.goalType] || "Objetivo";

  return (
    <main>
      <PageHero title="resultado" subtitle="com base nos dados fornecidos" />
      <div>
        <Card
          icon={TargetIcon}
          label="Custo da Meta"
          value={`R$ ${data.goalCost}`}
          subtitle={goalSubtitle}
        />
        <Card
          icon={CalendarHeartIcon}
          label="Prazo"
          value={`${data.goalTime} meses`}
          subtitle="Prazo para atingir a meta"
        />
      </div>
    </main>
  )
}
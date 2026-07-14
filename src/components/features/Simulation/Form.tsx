import { PiggyBankIcon } from "@phosphor-icons/react"
import { FormStep } from "./FormStep"
import { StepProgress } from "./Progress"

export const SimulationForm = () => {
  return (
    <div>
      <StepProgress currentStep={2} totalSteps={5} stepTitle="Qual a sua renda mensal bruta?"/>
      <FormStep
        icon={PiggyBankIcon}
        title="Pergunta 1?"
        question="sei lá"
        inputProps={{
          type: 'text',
          placeholder: 'quanto',
          prefix: 'R$',
        }}
      />
    </div>
  )
}
import {PiggyBankIcon } from "@phosphor-icons/react";

import type { FormStepProps } from "@/components/features/Simulation/FormStep/FormStep";
import type { InsightData } from "@/services/aiService";

export const simulationFormSteps: FormStepProps[] = [
  {
    id: 'income',
    icon: PiggyBankIcon,
    title: 'Qual a sua renda mensal bruta?',
    fields: [
      {
        type: 'input',
        name: 'income',
        label: 'Insira o valor completo somando todas as fontes.',
        inputProps: {
          placeholder: 'ex.: 5.000,00',
          prefix: 'R$',
          maxLength: 12,
          inputMode: 'numeric',
          autoFocus: true,
          enterKeyHint: 'next',
        },
      },
    ],
  },
  {
    id: 'expenses',
    icon: PiggyBankIcon,
    title: 'Qual o seu gasto mensal?',
    fields: [
      {
        type: 'input',
        name: 'expenses',
        label: '(Aluguel, contas, alimentação, etc.)',
        inputProps: {
          placeholder: 'ex.: 3.000,00',
          prefix: 'R$',
          maxLength: 12,
          inputMode: 'numeric',
          autoFocus: true,
          enterKeyHint: 'next',
        },
      },
    ],
  },
  {
    id: 'loans',
    icon: PiggyBankIcon,
    title: 'Você tem atualmente algum valor comprometido com parcelas ou empréstimos?',
    hideNextButton: (values) => values.hasLoans !== 'yes',
    fields: [
      {
        type: 'buttons',
        name: 'hasLoans',
        options: [
          { label: 'Sim', value: 'yes', action: 'toggle' },
          { label: 'Não', value: 'no', action: 'next' }
        ]
      },
      {
        type: 'input',
        name: 'loanAmount',
        label: 'Valor total das parcelas ou empréstimos:',
        showIf: (values) => values.hasLoans === 'yes',
        inputProps: {
          placeholder: 'ex.: 500,00',
          prefix: 'R$',
          maxLength: 12,
          inputMode: 'numeric',
          autoFocus: true,
          enterKeyHint: 'next',
        },
      }
    ]
  },
  {
    id: 'goal',
    icon: PiggyBankIcon,
    title: 'Qual é o objetivo que você deseja alcançar?',
    fields: [
      {
        type: 'input',
        name: 'goalTitle',
        label: 'Digite um título para o objetivo',
        inputProps: {
          placeholder: 'ex.: Comprar um computador',
          autoFocus: true,
          enterKeyHint: 'next',
        }
      }
    ]
  },
  {
    id: 'goalCost',
    icon: PiggyBankIcon,
    title: 'Quanto Custa atingir esse objetivo?',
    fields: [
      {
        type: 'input',
        name: 'goalCost',
        label: ' ',
        inputProps: {
          placeholder: 'ex.: 10.000,00',
          prefix: 'R$',
          maxLength: 12,
          inputMode: 'numeric',
          autoFocus: true,
          enterKeyHint: 'next',
        }
      }
    ]
  },
  {
    id: 'goalTime',
    icon: PiggyBankIcon,
    title: 'Em quantos meses você planeja atingir esse objetivo?',
    fields: [
      {
        type: 'number',
        name: 'goalTime',
        label: ' ',
        suffix: 'meses',
        inputProps: {
          placeholder: 'ex.: 12',
          minValue: 0,
          inputMode: 'numeric',
          autoFocus: true,
          enterKeyHint: 'done',
        }
      }
    ]
  }
] satisfies FormStepProps[]

export interface SimulationFormData {
  income: string;
  expenses: string;
  hasLoans: 'yes' | 'no';
  loanAmount?: string;
  goalTitle: string;
  goalCost: string;
  goalTime: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export type SimulationRecord = SimulationFormData & {
  id: string
  insight?: InsightData
  chatHistory?: ChatMessage[]
}
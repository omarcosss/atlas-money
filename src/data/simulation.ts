import type { FormStepProps } from "@/components/features/Simulation/FormStep";
import { PiggyBankIcon } from "@phosphor-icons/react";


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
        },
      },
    ],
  },
  {
    id: 'loans',
    icon: PiggyBankIcon,
    title: 'Você tem atualmente algum valor comprometido com parcelas ou empréstimos?',
    fields: [
      {
        type: 'buttons',
        name: 'hasLoans',
        options: [
          { label: 'Sim', value: 'yes' },
          { label: 'Não', value: 'no' }
        ]
      },
      {
        type: 'input',
        name: 'loanAmount',
        label: ' ',
        showIf: (values) => values.hasLoans === 'yes',
        inputProps: {
          placeholder: 'ex.: 500,00',
          prefix: 'R$',
          maxLength: 12,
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
        type: 'radio',
        name: 'goalType',
        options: [
          { label: 'Personalizar', value: 'custom' },
          { label: 'Viagem', value: 'travel' },
          { label: 'Casa', value: 'house' },
          { label: 'Carro', value: 'car' },
          { label: 'Educação', value: 'education' },
          { label: 'Emergências', value: 'emergencies' },
        ]
      },
      {
        type: 'input',
        name: 'customGoalTitle',
        label: 'Digite um título para o objetivo',
        showIf: (values) => values.goalType === 'custom',
        inputProps: {
          placeholder: 'ex.: Comprar um computador',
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
        type: 'input',
        name: 'goalTime',
        label: ' ',
        suffix: 'meses',
        inputProps: {
          placeholder: 'ex.: 12',
          type: 'number',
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
  goalType: 'custom' | 'travel' | 'house' | 'car' | 'education' | 'emergencies';
  customGoalTitle?: string;
  goalCost: string;
  goalTime: string;
}
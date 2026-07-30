import type { SimulationRecord } from "./simulation";

const RESPONSE_SCHEMA = `{
    "feasibility": {
      "status": "viable" | "needs_adjustment" | "unfeasible",
      "score": 0, // Um número de 0 a 100 representando a saúde financeira geral e a viabilidade do plano
      "content": "<Análise objetiva sobre se a meta é atingível no prazo com o valor disponível. Mencione os números relevantes.>"
    },
    "diagnosis": {
      "content": "<Diagnóstico focado no comprometimento do orçamento: quantos % da renda está comprometida com os gastos e dívidas, e o que isso representa para a saúde financeira.>"
    },
    "suggestions": {
      "items": ["<Sugestão prática e concreta para reduzir gastos ou reorganizar o orçamento>"]
    },
    "extraIncome": {
      "items": ["<Ideia prática para gerar renda extra compativel com a realidade brasileira>"]
    },
    "investment": {
      "items": ["<Sugestão de investimento acessível para o perfil apresentado, com foco em atingir a meta>"]
    },
    "motivation": {
    "content": "<Mensagem final motivacional e personalizada, citando a meta pelo nome.>"
    }
  }
  `

const parseCurrency = (value: string) => {
  if (!value) return 0;
  return Number(value.replace(/\\./g, '').replace(',', '.'));
}

const calcMonthlySavings = (simulation: SimulationRecord) => {
  const income = parseCurrency(simulation.income);
  const expenses = parseCurrency(simulation.expenses);
  const debts = simulation.hasLoans === 'yes' && simulation.loanAmount ? parseCurrency(simulation.loanAmount) : 0;
  return income - expenses - debts;
}

export function buildAIPrompt(simulation: SimulationRecord) {
  const { income, expenses, hasLoans, loanAmount, goalTitle, goalCost, goalTime } = simulation
  
  const goalName = goalTitle;
  const debts = hasLoans === 'yes' && loanAmount ? loanAmount : '0,00';
  const goalAmount = goalCost;
  const goalDeadline = goalTime;
  
  const monthlySavings = calcMonthlySavings(simulation)
  const monthlySavingsNeeded = parseCurrency(goalAmount) / parseInt(goalDeadline || "1")

  return `
    Você é um educador financeiro especializado em finanças pessoais.
    Analise os dados abaixo e gere um diagnóstico financeiro personalizado com linguagem clara, didatica e encorajadora, voltado para pessoas sem conhecimento financeiro. o diagnóstico será exibido diretamente ao usuário no app, fale sempre em segunda pessoa ("você tem...", "sua meta...").

    Dados da simulação:
    - Renda mensal bruta: ${income}
    - Custos fixos essenciais: ${expenses}
    - Dívidas e parcelas mensais: ${debts}
    - Valor disponível por mês: ${monthlySavings} reais
    - Meta: ${goalName}
    - Custo da meta: ${goalAmount}
    - Prazo desejado: ${goalDeadline} meses
    - Economia mensal necessária para atingir a meta no prazo: ${monthlySavingsNeeded.toFixed(2)} reais
    - Saldo após reserva para a meta: ${(monthlySavings - monthlySavingsNeeded).toFixed(2)} reais

    Retorne APENAS um JSON válido, sem texto adicional, sem blocos de código, neste formato exato:

    ${RESPONSE_SCHEMA}

    Regras:
    - Todos os textos em português do Brasil
    - Máximo de 4 itens por lista
    - Seja especifico ao citar valores calculados
    - Não repita informações entre seções
    - Nunca use markdown dentro dos valores do JSON
    - Para o campo "feasibility.status", use os seguintes critérios:
      - "viable": saldo após reserva para a meta maior ou igual a 0
      - "needs_adjustment": saldo negativo de até 20% do valor da economia mensal necessária
      - "unfeasible": saldo negativo superior a 20% do valor da economia mensal necessária
  `
}
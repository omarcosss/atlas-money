import type { ChatMessage,SimulationRecord } from "@/data/simulation"

interface GeminiResponse {
  candidates: {
    content: {
      parts: { text: string }[]
    }
  }[]
}

export interface InsightData {
  feasibility: {
    status: "viable" | "needs_adjustment" | "unfeasible"
    score: number
    content: string
  }
  diagnosis: {
    content: string
  }
  suggestions: {
    items: string []
  }
  extraIncome: {
    items: string[]
  }
  investment: {
    items: string[]
  }
  motivation: {
    content: string
  }
}

const API_KEY = String(import.meta.env.VITE_GEMINI_API_KEY)
const MODEL_NAME = "gemini-flash-latest"
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`

const callGeminiAPI = async (prompt: string) => {
  const response = await fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  })

  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status}`)
  }

  return (await response.json()) as GeminiResponse
}

export const getInsight = async (prompt: string): Promise<InsightData> => {
  const response = await callGeminiAPI(prompt);
  const text = response.candidates[0].content.parts[0].text;
  const cleanText = text.replace(/```json\\n?/g, '').replace(/```\\n?/g, '').trim();
  return JSON.parse(cleanText) as InsightData;
}

export const sendChatMessage = async (
  message: string,
  history: ChatMessage[],
  simulationData: SimulationRecord
): Promise<string> => {
  const systemInstruction = `Você é um educador financeiro especializado em finanças pessoais.
Um usuário está pedindo ajuda com base em sua simulação financeira:
- Renda: R$ ${simulationData.income}
- Custos Fixos: R$ ${simulationData.expenses}
- Empréstimos: ${simulationData.hasLoans === 'yes' ? 'R$ ' + simulationData.loanAmount : 'Nenhum'}
- Meta: ${simulationData.goalTitle}
- Valor da meta: R$ ${simulationData.goalCost}
- Prazo: ${simulationData.goalTime} meses

Responda às dúvidas dele de forma clara, amigável e encorajadora.
Use o formato Markdown para tornar a leitura fácil (negrito, listas, quebras de linha).
Responda diretamente à última mensagem considerando todo o contexto da simulação.`;

  const contents = history.map((msg) => ({
    role: msg.role,
    parts: [{ text: msg.text }],
  }));

  contents.push({ role: 'user', parts: [{ text: message }] });

  const body = {
    systemInstruction: {
      parts: [{ text: systemInstruction }]
    },
    contents,
  };

  const response = await fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status}`);
  }

  const json = await response.json() as GeminiResponse;
  
  if (json.candidates && json.candidates.length > 0) {
    return json.candidates[0].content.parts[0].text;
  }
  throw new Error("Resposta inválida da IA");
};

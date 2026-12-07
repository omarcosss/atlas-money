import type { ChatMessage,SimulationRecord } from "@/data/simulation"

interface GeminiResponse {
  candidates: {
    content: {
      parts: { text: string }[]
    }
  }[]
  error?: {
    message?: string
    status?: string
  }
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
// Tried in order: when a model is overloaded (503) or rate-limited, fall back to the next one.
const MODEL_NAMES = ["gemini-flash-latest", "gemini-flash-lite-latest"]
const geminiUrl = (model: string) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`

const MAX_RETRIES = 2
const RETRYABLE_STATUSES = [429, 500, 502, 503, 504]

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const callModel = async (model: string, body: object) => {
  for (let attempt = 0; ; attempt += 1) {
    const response = await fetch(geminiUrl(model), {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": API_KEY },
      body: JSON.stringify(body),
    })

    if (response.ok) {
      return (await response.json()) as GeminiResponse
    }

    const errorBody = (await response.json().catch(() => null)) as GeminiResponse | null
    const message = errorBody?.error?.message
    const retryable = RETRYABLE_STATUSES.includes(response.status)

    if (retryable && attempt < MAX_RETRIES) {
      const retryAfter = Number(response.headers.get("Retry-After"))
      const backoff = Math.min(1000 * 2 ** attempt, 8000)
      await wait(Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : backoff)
      continue
    }

    const error = new Error(
      `Gemini API request failed (${model}, ${response.status})${message ? `: ${message}` : ""}`,
    ) as Error & { retryable?: boolean }
    error.retryable = retryable
    throw error
  }
}

const callGeminiAPI = async (body: object) => {
  let lastError: unknown
  for (const model of MODEL_NAMES) {
    try {
      return await callModel(model, body)
    } catch (error) {
      lastError = error
      if (!(error as { retryable?: boolean }).retryable) throw error
    }
  }
  throw lastError
}

export const getInsight = async (prompt: string): Promise<InsightData> => {
  const response = await callGeminiAPI({
    contents: [{ parts: [{ text: prompt }] }],
  });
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

  const json = await callGeminiAPI(body);
  
  if (json.candidates && json.candidates.length > 0) {
    return json.candidates[0].content.parts[0].text;
  }
  throw new Error("Resposta inválida da IA");
};

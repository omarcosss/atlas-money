import "./SimulationChat.css";

import { ChatCircleIcon, CircleNotchIcon, PaperPlaneRightIcon, XIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

import { Button } from "@/components/shared/Button/Button";
import { TextField } from "@/components/shared/TextField/TextField";
import type { ChatMessage, SimulationRecord } from "@/data/simulation";
import { useSimulationStorage } from "@/hooks/useSimulationStorage";
import { sendChatMessage } from "@/services/aiService";

interface SimulationChatProps {
  simulationId: string;
}

export function SimulationChat({ simulationId }: SimulationChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { getFormData, updateChatHistory } = useSimulationStorage();
  const simulation = getFormData(simulationId) as SimulationRecord;

  const [history, setHistory] = useState<ChatMessage[]>(simulation?.chatHistory || []);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history, isOpen]);

  if (!simulation) return null;

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue("");
    setError(null);

    const newHistory: ChatMessage[] = [...history, { role: "user", text: userMessage }];
    setHistory(newHistory);
    updateChatHistory(simulationId, newHistory);
    setIsLoading(true);

    try {
      const responseText = await sendChatMessage(userMessage, history, simulation);

      const updatedHistory: ChatMessage[] = [...newHistory, { role: "model", text: responseText }];
      setHistory(updatedHistory);
      updateChatHistory(simulationId, updatedHistory);
    } catch (err) {
      console.error(err);
      setError("Ops, não consegui gerar uma resposta. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {!isOpen && (
        <div
          className="shadow-xl rounded-full"
            style={{'position': 'fixed', 'bottom': '1.5rem', 'right': '1.5rem'}}
        >
          <Button
            onPress={() => setIsOpen(true)}
            style={{'height':'4rem', 'width': '4rem'}}
            className="fixed bottom-6 right-6 z-50 bg-brand text-white p-4 rounded-full shadow-lg hover:bg-brand/90 transition-transform hover:scale-105 flex items-center gap-3"
          >
            <ChatCircleIcon size={32} weight="bold" />
            {/*<span className="font-medium hidden md:block">Tire suas dúvidas com IA</span>*/}
          </Button>
        </div>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col overflow-hidden border border-gray-200 bg-gray-50 shadow-2xl animate-in slide-in-from-bottom-4 lg:inset-auto lg:bottom-6 lg:right-6 lg:h-[600px] lg:w-[400px] lg:rounded-lg">
          {/* Header */}
          <div className="chat-header">
            <div className="flex items-center gap-3">
              <ChatCircleIcon size={24} weight="fill" />
              <h2 className="font-bold">Educador Financeiro IA</h2>
            </div>
            <Button
              onPress={() => setIsOpen(false)}
              variant="quiet"
              aria-label="Fechar chat"
            >
              <XIcon weight="bold" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-4 overflow-visible pt-18">
            {history.length === 0 && (
              <div className="text-center text-gray-500 my-auto p-6 bg-white rounded-xl shadow-sm">
                <p>Olá! Sou a sua IA financeira.</p>
                <p className="text-sm mt-2">Você pode me perguntar detalhes sobre sua simulação, como reduzir os gastos ou opções de investimento!</p>
              </div>
            )}

            {history.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    msg.role === 'user'
                      ? 'user-bubble bg-brand text-white rounded-br-none'
                      : ' text-gray-800 '
                  }`}
                >
                  <div className="text-sm leading-relaxed">
                    {msg.role === 'user' ? (
                      <div className="whitespace-pre-wrap">{msg.text}</div>
                    ) : (
                      <ReactMarkdown
                        components={{
                          p: ({node: _node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
                          ul: ({node: _node, ...props}) => <ul className="list-disc list-inside mb-2" {...props} />,
                          ol: ({node: _node, ...props}) => <ol className="list-decimal list-inside mb-2" {...props} />,
                          li: ({node: _node, ...props}) => <li className="mb-1" {...props} />,
                          h1: ({node: _node, ...props}) => <h1 className="font-bold text-lg mb-2" {...props} />,
                          h2: ({node: _node, ...props}) => <h2 className="font-bold text-[1.05rem] mb-2" {...props} />,
                          h3: ({node: _node, ...props}) => <h3 className="font-bold mb-1" {...props} />,
                          strong: ({node: _node, ...props}) => <strong className="font-bold text-gray-900" {...props} />,
                          em: ({node: _node, ...props}) => <em className="italic" {...props} />,
                          hr: ({node: _node, ...props}) => <hr className="my-3 border-gray-200" {...props} />,
                        }}
                      >
                        {msg.text}
                      </ReactMarkdown>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[85%] flex items-center gap-2">
                  <CircleNotchIcon size={16} weight="bold" className="animate-spin text-brand" />
                  <span className="text-xs text-gray-500 font-medium">Analisando...</span>
                </div>
              </div>
            )}

            {error && (
              <div className="text-center text-red-500 text-xs font-medium">
                {error}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 bg-white border-t border-gray-100 flex items-center gap-2">
            <TextField
              type="text"
              value={inputValue}
              onChange={setInputValue}
              onKeyDown={handleKeyDown}
              isDisabled={isLoading}
              placeholder="Pergunte algo sobre seu plano..."
              style={{ width: '100%' }}
            ></TextField>
            <Button
              onPress={handleSend}
              isDisabled={!inputValue.trim() || isLoading}
              aria-label="Enviar mensagem"
            >
              <PaperPlaneRightIcon size={32} weight="regular" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

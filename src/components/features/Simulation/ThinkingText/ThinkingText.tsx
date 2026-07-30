import { useEffect, useRef, useState } from "react";

const DEFAULT_PHRASES = [
  "Revendo gastos...",
  "Estimando saúde financeira...",
  "Construindo seu plano personalizado...",
  "Simulando cenários para o seu futuro...",
  "Desenhando rotas para suas metas...",
  "Ajustando as variáveis do seu planejamento...",
  "Estruturando seu próximo passo financeiro...",
  "Buscando os melhores caminhos para o seu perfil...",
  "Alinhando seus hábitos aos seus objetivos..."
];

interface ThinkingTextProps {
  /** Phrases to rotate through. Defaults to the standard analysis copy. */
  phrases?: string[];
  /** Time each phrase stays on screen, in ms. */
  intervalMs?: number;
  className?: string;
}

/**
 * Rotates through a list of phrases with a fade + slide transition,
 * looping back to the start. Pauses (rather than resets) if the
 * phrase list changes length to avoid an out-of-bounds index.
 */
export function ThinkingText({
  phrases = DEFAULT_PHRASES,
  intervalMs = 2200,
  className = "",
}: ThinkingTextProps) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (phrases.length <= 1) return;

    const cycle = () => {
      // fade out, then swap text, then fade back in
      setVisible(false);
      timeoutRef.current = setTimeout(() => {
        setIndex((prev) => (prev + 1) % phrases.length);
        setVisible(true);
      }, 250); // must match the CSS transition duration below
    };

    const id = setInterval(cycle, intervalMs);
    return () => {
      clearInterval(id);
      clearTimeout(timeoutRef.current);
    };
  }, [phrases, intervalMs]);

  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-block text-sm text-gray-500 ${className}`}
    >
      <span
        key={index}
        className="inline-block transition-all duration-[250ms] ease-out"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(4px)",
        }}
      >
        {phrases[index]}
      </span>
    </span>
  );
}

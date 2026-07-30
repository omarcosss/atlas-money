import { ClockIcon } from "@phosphor-icons/react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/shared/Button/Button";

const BRAND = "#004EDB";

export function HomePage() {
  const navigate = useNavigate();

  return (
    <main className="mx-auto flex w-full max-w-xl lg:max-w-dvw lg:grid lg:h-dvh grid-cols-2 flex-col items-center justify-center lg:min-h-vh lg:py-0">
      {/* Illustration */}
      <div className="relative decorative-bg w-full h-32 lg:h-full items-center justify-center ">
      </div>

      {/* Copy */}
      <div className="flex flex-col items-center gap-6 text-center px-4 py-8 lg:flex-1 lg:items-start lg:h-full lg:px-12 lg:py-32 lg:gap-8 lg:text-left">
        <h1 className="text-4xl font-black leading-tight text-brand lg:text-5xl">
          Bem vindo ao Atlas Money.
        </h1>

        <div className="flex flex-col gap-4 text-foreground-secondary">
          <p>
            Vamos fazer algumas perguntas sobre as suas finanças e gerar um
            plano personalizado para que você consiga atingir a sua meta.
          </p>

          <div className="flex items-center justify-center gap-2 text-sm lg:justify-start">
            <ClockIcon size={18} weight="bold" style={{ color: BRAND }} />
            <span>Esse processo leva em torno de 2 minutos.</span>
          </div>
        </div>

        <Button
          variant="primary"
          className="w-full lg:w-auto lg:px-10"
          onPress={() => navigate("/simulacao")}
        >
          Iniciar
        </Button>
      </div>
    </main>
  );
}

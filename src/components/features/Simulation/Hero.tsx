import { Button } from "@/components/shared/Button";

export function SimulationHero() {
  return (
    <div className="flex flex-col gap-8">
      <img src="/hero-piggy.svg" />
      <h1 className="font-black text-brand text-4xl">Bem vindo ao Atlas Money.</h1>
      <p className="text-foreground-secondary">
        Vamos fazer algumas perguntas sobre as suas finanças e gerar um plano personalizado para que você consiga atingir a sua meta.
        <br/>
        <br/>
        Esse processo leva em torno de 2 minutos.
      </p>
      <Button variant="primary" >Iniciar</Button>
    </div>
  )
}
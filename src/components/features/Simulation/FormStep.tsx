import { Input, type InputProps } from "@/components/shared/Input";
import type { Icon } from "@phosphor-icons/react";

interface FormStepProps {
  id: string
  icon: Icon
  title: string
  question: string
  inputProps: InputProps
}

export function FormStep({ id, icon: Icon, title, question, inputProps }: FormStepProps) {
  return (
    <div className="">
      <div>
        <Icon size={32} className="text-primary-foreground"/>
      </div>
      <h2>{title}</h2>
      <h3>{question}</h3>
      <form>
        <Input {...inputProps} />
      </form>
    </div>
  )
}
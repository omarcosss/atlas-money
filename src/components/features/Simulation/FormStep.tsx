import { Button } from "@/components/shared/Button";
import { Input, type InputProps } from "@/components/shared/Input";
import type { Icon } from "@phosphor-icons/react";
import { useState, type SyntheticEvent } from "react";
import { currencyMask } from "@/utils/currency";

export type FieldType = 'input' | 'radio' | 'buttons';

export interface BaseField {
  type: FieldType;
  name: string;
  label?: string;
  showIf?: (values: Record<string, any>) => boolean;
}

export interface InputField extends BaseField {
  type: 'input';
  inputProps?: InputProps;
  suffix?: string;
}

export interface RadioField extends BaseField {
  type: 'radio';
  options: { label: string; value: string }[];
}

export interface ButtonsField extends BaseField {
  type: 'buttons';
  options: { label: string; value: string; action?: 'next' }[];
}

export type FormField = InputField | RadioField | ButtonsField;

export interface FormStepProps {
  id: string;
  icon?: Icon;
  title: string;
  fields: FormField[];
  nextStepId?: string | ((values: Record<string, any>) => string);
}

interface ActionButtonsProps {
  onBack: () => void;
  onNext: (values: Record<string, any>) => void;
  hideBackButton?: boolean;
}

export function FormStep({ title, fields, onBack, onNext, hideBackButton }: FormStepProps & ActionButtonsProps) {
  const [values, setValues] = useState<Record<string, any>>({});

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    onNext(values);
  }

  const handleInputChange = (name: string, value: any, isCurrency?: boolean) => {
    const formattedValue = isCurrency ? currencyMask(value) : value;
    setValues((prev) => ({ ...prev, [name]: formattedValue }));
  };
  
  const visibleFields = fields.filter(field => !field.showIf || field.showIf(values));

  const isNextDisabled = visibleFields.some(f => {
    if (f.type === 'buttons') return !values[f.name];
    return !values[f.name];
  });

  return (
    <div className="flex flex-col gap-4 pt-4">
      <h2 className="text-brand font-black text-2xl ">{title}</h2>
      <form className="flex flex-col py-3 gap-8" onSubmit={handleSubmit}>
        {visibleFields.map((field) => (
          <div key={field.name} className="flex flex-col gap-1">
            {field.label && <label className="mx-1 text-xs text-foreground-secondary">{field.label}</label>}
            
            {field.type === 'input' && (
              <div className="flex items-center gap-2">
                <Input 
                  {...field.inputProps} 
                  value={values[field.name] || ''} 
                  onChange={(e) => {
                    const isCurrency = field.inputProps?.prefix === 'R$';
                    handleInputChange(field.name, e.target.value, isCurrency);
                  }}
                />
                {field.suffix && <span className="text-sm font-medium text-foreground-secondary">{field.suffix}</span>}
              </div>
            )}

            {field.type === 'radio' && (
              <div className="flex flex-col gap-2">
                {field.options.map(option => (
                  <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name={field.name}
                      value={option.value}
                      checked={values[field.name] === option.value}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      className="w-4 h-4 text-brand bg-background-secondary border-outline"
                    />
                    <span className="text-sm text-foreground">{option.label}</span>
                  </label>
                ))}
              </div>
            )}

            {field.type === 'buttons' && (
              <div className="flex flex-col gap-2">
                {field.options.map(option => (
                  <Button 
                    key={option.value}
                    variant={values[field.name] === option.value ? 'primary' : 'secondary'}
                    onClick={() => {
                      handleInputChange(field.name, option.value);
                      if (option.action === 'next') {
                         setTimeout(() => onNext({ ...values, [field.name]: option.value }), 0);
                      }
                    }}
                    type="button"
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            )}
          </div>
        ))}
        <div className="flex gap-4">
          <Button className="flex-1" variant="primary" type="submit" disabled={isNextDisabled}>Prox</Button>
          {!hideBackButton && (
            <Button className="flex-1" variant="secondary" type="button" onClick={onBack}>Voltar</Button>
          )}
        </div>
      </form>
    </div>
  )
}
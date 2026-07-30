import type { Icon } from "@phosphor-icons/react";
import { type SyntheticEvent, useRef,useState } from "react";

import { Button } from "@/components/shared/Button/Button";
import { NumberField, type NumberFieldProps } from "@/components/shared/NumberField/NumberField";
import { TextField, type TextFieldProps } from "@/components/shared/TextField/TextField";
import { ToggleButton } from "@/components/shared/ToggleButton/ToggleButton";
import { currencyMask } from "@/utils/currency";

export type FieldType = 'input' | 'number' | 'radio' | 'buttons';

export interface BaseField {
  type: FieldType;
  name: string;
  label?: string;
  showIf?: (values: Record<string, unknown>) => boolean;
}

export interface InputField extends BaseField {
  type: 'input';
  inputProps?: TextFieldProps & { prefix?: string };
  suffix?: string;
}

export interface NumberInputField extends BaseField {
  type: 'number';
  inputProps?: NumberFieldProps & { prefix?: string };
  suffix?: string;
}

export interface RadioField extends BaseField {
  type: 'radio';
  options: { label: string; value: string; icon?: React.ElementType }[];
}

export interface ButtonsField extends BaseField {
  type: 'buttons';
  options: { label: string; value: string; action?: 'next' | 'toggle' }[];
}

export type FormField = InputField | NumberInputField | RadioField | ButtonsField;

export interface FormStepProps {
  id: string;
  icon?: Icon;
  title: string;
  fields: FormField[];
  nextStepId?: string | ((values: Record<string, unknown>) => string);
  hideNextButton?: boolean | ((values: Record<string, unknown>) => boolean);
}

interface ActionButtonsProps {
  onBack: () => void;
  onNext: (values: Record<string, unknown>) => void;
  hideBackButton?: boolean;
}

export function FormStep({ title, fields, onBack, onNext, hideBackButton, hideNextButton }: FormStepProps & ActionButtonsProps) {
  const [values, setValues] = useState<Record<string, unknown>>({});
  const isSubmitting = useRef(false);
  
  const triggerSubmit = () => {
    if (!isSubmitting.current) {
      isSubmitting.current = true;
      onNext(values);
      setTimeout(() => { isSubmitting.current = false; }, 500);
    }
  };

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    triggerSubmit();
  }

  const handleInputChange = (name: string, value: unknown, isCurrency?: boolean) => {
    const formattedValue = isCurrency ? currencyMask(value as string | number) : value;
    setValues((prev) => ({ ...prev, [name]: formattedValue }));
  };
  
  const visibleFields = fields.filter(field => !field.showIf || field.showIf(values));

  const isNextDisabled = visibleFields.some(f => {
    if (f.type === 'buttons') return !values[f.name];
    return !values[f.name];
  });

  const isNextHidden = typeof hideNextButton === 'function' ? hideNextButton(values) : hideNextButton;

  return (
    <div className="flex flex-col gap-4 pt-4 lg:pt-0">
      <h2 className="text-brand font-black text-2xl ">{title}</h2>
      <form className="flex flex-col py-3 gap-8" onSubmit={handleSubmit}>
        {visibleFields.map((field) => (
          <div key={field.name} className="flex flex-col gap-1">
            {field.label && <label className="mx-1 text-xs text-foreground-secondary">{field.label}</label>}
            
            {field.type === 'input' && (
              <div className="flex items-center gap-2">
                {field.inputProps?.prefix && (
                  <span className="text-sm font-medium text-foreground-secondary">{field.inputProps.prefix}</span>
                )}
                <div className="flex-1">
                  <TextField 
                    {...field.inputProps} 
                    value={(values[field.name] as string) || ''} 
                    onChange={(value) => {
                      const isCurrency = field.inputProps?.prefix === 'R$';
                      handleInputChange(field.name, value, isCurrency);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        if (!isNextDisabled) triggerSubmit();
                      }
                    }}
                  />
                </div>
                {field.suffix && (
                  <span className="text-sm font-medium text-foreground-secondary">{field.suffix}</span>
                )}
              </div>
            )}

            {field.type === 'number' && (
              <div className="flex items-center gap-2">
                {field.inputProps?.prefix && (
                  <span className="text-sm font-medium text-foreground-secondary">{field.inputProps.prefix}</span>
                )}
                <div className="flex-1">
                  <NumberField 
                    {...field.inputProps} 
                    minValue={0}
                    formatOptions={{style: "decimal"}}
                    value={Number(values[field.name]) || undefined} 
                    onChange={(value) => {
                      handleInputChange(field.name, value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        if (!isNextDisabled) triggerSubmit();
                      }
                    }}
                  />
                </div>
                {field.suffix && (
                  <span className="text-sm font-medium text-foreground-secondary">{field.suffix}</span>
                )}
              </div>
            )}

            {field.type === 'radio' && (
              <div className="grid grid-cols-2 gap-3">
                {field.options.map(option => {
                  const isChecked = values[field.name] === option.value;
                  const IconComp = option.icon;
                  return (
                    <label 
                      key={option.value} 
                      className={`flex flex-col items-center justify-center py-5 px-2 gap-3 rounded-lg border cursor-pointer transition-colors ${
                        isChecked 
                          ? 'border-brand bg-brand/5 text-brand' 
                          : 'border-gray-300 bg-transparent text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name={field.name}
                        value={option.value}
                        checked={isChecked}
                        onChange={(e) => handleInputChange(field.name, e.target.value)}
                        className="hidden"
                      />
                      {IconComp && <IconComp size={32} weight={isChecked ? "bold" : "regular"} />}
                      <span className="text-base text-gray-800">{option.label}</span>
                    </label>
                  );
                })}
              </div>
            )}

            {field.type === 'buttons' && (
              <div className="flex flex-col gap-2">
                {field.options.map(option => {
                  if (option.action === 'toggle') {
                    return (
                      <ToggleButton 
                        key={option.value}
                        isSelected={values[field.name] === option.value}
                        onChange={(isSelected) => {
                          handleInputChange(field.name, isSelected ? option.value : undefined);
                        }}
                      >
                        {option.label}
                      </ToggleButton>
                    );
                  } else {
                    return (
                      <Button 
                        key={option.value}
                        variant="primary"
                        onPress={() => {
                          handleInputChange(field.name, option.value);
                          if (option.action === 'next') {
                             setTimeout(() => onNext({ ...values, [field.name]: option.value }), 0);
                          }
                        }}
                        type="button"
                      >
                        {option.label}
                      </Button>
                    );
                  }
                })}
              </div>
            )}
          </div>
        ))}
        <div className="flex flex-col lg:flex-row-reverse  gap-2">
          {!isNextHidden && (
            <Button 
              className="flex-1" 
              variant="primary" 
              type="submit" 
              isDisabled={isNextDisabled}
              onPress={() => triggerSubmit()}
            >
              Próximo
            </Button>
          )}
          {!hideBackButton && (
            <Button className="flex-1" variant="secondary" type="button" onPress={onBack}>Voltar</Button>
          )}
        </div>
      </form>
    </div>
  )
}

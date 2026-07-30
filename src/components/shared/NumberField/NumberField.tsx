import './NumberField.css';

import { MinusIcon, PlusIcon } from '@phosphor-icons/react';
import {
  Group,
  Input,
  NumberField as AriaNumberField,
  type NumberFieldProps as AriaNumberFieldProps,
  type ValidationResult
} from 'react-aria-components/NumberField';

import {Button} from '@/components/shared/Button/Button';
import {Description,FieldError, Label} from '@/components/shared/Form/Form';

export interface NumberFieldProps extends AriaNumberFieldProps {
  label?: string;
  description?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
  placeholder?: string;
}

export function NumberField({label, description, errorMessage, ...props}: NumberFieldProps) {
  return (
    <AriaNumberField {...props}>
      <Label>{label}</Label>
      <Group>
        <Input className="react-aria-Input inset" />
        <Button style={{'height':'2.5rem'}} slot="decrement" variant="secondary">
          <MinusIcon />
        </Button>
        <Button style={{'height':'2.5rem'}} slot="increment" variant="secondary">
          <PlusIcon />
        </Button>
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaNumberField>
  );
}

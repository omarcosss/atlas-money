import './Field.css';

import { 
  FieldError as AriaFieldError, 
  type FieldErrorProps, 
  Label as AriaLabel, 
  type LabelProps, 
  Text, 
  type TextProps 
} from 'react-aria-components';

export function Label(props: LabelProps) {
  return <AriaLabel {...props} className={`react-aria-Label ${props.className || ''}`} />;
}

export function Description(props: TextProps) {
  return <Text {...props} slot="description" className={`react-aria-Description ${props.className || ''}`} />;
}

export function FieldError(props: FieldErrorProps) {
  return <AriaFieldError {...props} className={`react-aria-FieldError ${props.className || ''}`} />;
}

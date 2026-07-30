import './ProgressBar.css';

import {
  ProgressBar as AriaProgressBar,
  type ProgressBarProps as AriaProgressBarProps
} from 'react-aria-components/ProgressBar';

import {Label} from '@/components/shared/Form/Form';

export interface ProgressBarProps extends AriaProgressBarProps {
  label?: string;
  noAnimation?: boolean
}

export function ProgressBar({label, noAnimation=false, ...props}: ProgressBarProps) {
  return (
    <AriaProgressBar {...props}>
      {({percentage, valueText, isIndeterminate}) => (
        <>
          <Label>{label}</Label>
          <span className="value">{valueText}</span>
          <div className={`track inset ${noAnimation ? 'no-animation' : '' }` }>
            <div
              className="fill"
              style={{'--percent': (isIndeterminate ? 100 : percentage) + '%'} as React.CSSProperties}
            />
          </div>
        </>
      )}
    </AriaProgressBar>
  );
}

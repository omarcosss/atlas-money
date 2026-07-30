import './Meter.css';

import {Meter as AriaMeter, type MeterProps as AriaMeterProps} from 'react-aria-components/Meter';

import {Label} from '@/components/shared/Form/Form';

export interface MeterProps extends AriaMeterProps {
  label?: string;
}

export function Meter({label, ...props}: MeterProps) {
  return (
    <AriaMeter {...props}>
      {({percentage, valueText}) => (
        <>
          <Label>{label}</Label>
          <span className="value">{valueText}</span>
          <div className="track inset">
            <div
              className="fill"
              style={
                {
                  width: percentage + '%',
                  '--fill-color':
                    percentage > 80
                      ? 'var(--green)'
                      : percentage > 60
                        ? 'var(--orange)'
                        : 'var(--red)'
                } as React.CSSProperties
              }
            />
          </div>
        </>
      )}
    </AriaMeter>
  );
}

import React from 'react';
import {RevealUp} from './RevealUp';

type Props = {
  lines: string[];
  baseDelay?: number;
  stagger?: number;
  fontSize: number;
  color: string;
  fontWeight?: number;
  lineHeight?: number;
};

export const SplitLines: React.FC<Props> = ({
  lines,
  baseDelay = 0,
  stagger = 10,
  fontSize,
  color,
  fontWeight = 700,
  lineHeight = 0.95,
}) => {
  return (
    <div>
      {lines.map((line, i) => (
        <RevealUp key={i} delay={baseDelay + i * stagger}>
          <div
            style={{
              fontSize,
              color,
              fontWeight,
              lineHeight,
            }}
          >
            {line}
          </div>
        </RevealUp>
      ))}
    </div>
  );
};

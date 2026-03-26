import React from 'react';
import {AbsoluteFill} from 'remotion';
import {brand} from '../Porto153Video';

type Props = {
  children: React.ReactNode;
  style?: React.CSSProperties;
};

export const Fullscreen: React.FC<Props> = ({children, style}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.bg,
        justifyContent: 'center',
        padding: '160px 90px',
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

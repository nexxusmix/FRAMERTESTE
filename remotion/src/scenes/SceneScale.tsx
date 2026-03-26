import React from 'react';
import {AbsoluteFill} from 'remotion';
import {RevealUp} from '../components/RevealUp';
import {NumberPunch} from '../components/NumberPunch';
import {brand} from '../Porto153Video';

type Props = {horizontal?: boolean};

export const SceneScale: React.FC<Props> = ({horizontal}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.bg,
        justifyContent: 'center',
        padding: horizontal ? '80px 160px' : '160px 90px',
      }}
    >
      <RevealUp>
        <NumberPunch
          value="+1M"
          color={brand.orange}
          fontSize={horizontal ? 180 : 240}
        />
      </RevealUp>

      <RevealUp delay={15}>
        <div
          style={{
            fontSize: horizontal ? 56 : 72,
            color: brand.offWhite,
            fontWeight: 600,
            marginTop: 20,
          }}
        >
          veículos/mês
        </div>
      </RevealUp>

      <RevealUp delay={30}>
        <div
          style={{
            fontSize: horizontal ? 34 : 42,
            color: brand.muted,
            letterSpacing: 3,
            marginTop: 40,
          }}
        >
          5ª MAIOR RODOVIA
        </div>
      </RevealUp>
    </AbsoluteFill>
  );
};

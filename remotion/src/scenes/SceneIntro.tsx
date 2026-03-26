import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {RevealUp} from '../components/RevealUp';
import {brand} from '../Porto153Video';

type Props = {horizontal?: boolean};

export const SceneIntro: React.FC<Props> = ({horizontal}) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 180], [1.04, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.bg,
        justifyContent: 'center',
        padding: horizontal ? '80px 160px' : '180px 110px',
        transform: `scale(${scale})`,
      }}
    >
      <RevealUp
        style={{
          fontSize: horizontal ? 28 : 36,
          color: brand.offWhite,
          opacity: 0.75,
          letterSpacing: 2,
          marginBottom: horizontal ? 30 : 50,
          fontWeight: 600,
        }}
      >
        PORTO 153 | ÂNCORA DE JORNADAS
      </RevealUp>

      <RevealUp delay={8}>
        <div
          style={{
            fontSize: horizontal ? 80 : 120,
            lineHeight: 0.95,
            color: brand.cyan,
            fontWeight: 700,
            textTransform: 'uppercase',
          }}
        >
          A DEMANDA
          <br />
          NÃO PRECISA
          <br />
          SER CRIADA.
        </div>
      </RevealUp>

      <RevealUp delay={60} style={{marginTop: horizontal ? 40 : 70}}>
        <div
          style={{
            fontSize: horizontal ? 62 : 92,
            lineHeight: 0.98,
            color: brand.offWhite,
            fontWeight: 700,
          }}
        >
          Precisa ser
          <br />
          capturada.
        </div>
      </RevealUp>
    </AbsoluteFill>
  );
};

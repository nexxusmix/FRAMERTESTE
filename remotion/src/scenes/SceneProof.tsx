import React from 'react';
import {AbsoluteFill} from 'remotion';
import {RevealUp} from '../components/RevealUp';
import {NumberPunch} from '../components/NumberPunch';
import {brand} from '../Porto153Video';

const nums = ['88', '72', '65', '58', '42'];

type Props = {horizontal?: boolean};

export const SceneProof: React.FC<Props> = ({horizontal}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.bg,
        padding: horizontal ? '80px 160px' : '180px 90px',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: horizontal ? 50 : 30,
          flexWrap: 'wrap',
          marginBottom: horizontal ? 50 : 80,
        }}
      >
        {nums.map((n, i) => (
          <NumberPunch
            key={n}
            value={n}
            delay={i * 6}
            color={i === 0 ? brand.orange : brand.offWhite}
            fontSize={horizontal ? 100 : 120}
          />
        ))}
      </div>

      <RevealUp delay={35}>
        <div
          style={{
            fontSize: horizontal ? 56 : 72,
            lineHeight: 1,
            color: brand.offWhite,
            fontWeight: 700,
          }}
        >
          Todos os motivos
          <br />
          de parada.
        </div>
      </RevealUp>

      <RevealUp delay={50} style={{marginTop: 24}}>
        <div
          style={{
            fontSize: horizontal ? 42 : 52,
            color: brand.cyan,
            fontWeight: 600,
          }}
        >
          Em um único ativo.
        </div>
      </RevealUp>
    </AbsoluteFill>
  );
};

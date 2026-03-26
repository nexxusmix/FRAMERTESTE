import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {RevealUp} from '../components/RevealUp';
import {NumberPunch} from '../components/NumberPunch';
import {brand} from '../Porto153Video';

type Props = {horizontal?: boolean};

export const SceneEconomics: React.FC<Props> = ({horizontal}) => {
  const frame = useCurrentFrame();

  const dividerWidth = interpolate(frame, [20, 50], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.bg,
        justifyContent: 'center',
        alignItems: 'center',
        padding: horizontal ? '60px 160px' : '80px',
      }}
    >
      <RevealUp>
        <div
          style={{
            display: 'flex',
            flexDirection: horizontal ? 'row' : 'column',
            alignItems: 'center',
            gap: horizontal ? 60 : 40,
          }}
        >
          <NumberPunch
            value="30–60"
            color={brand.offWhite}
            fontSize={horizontal ? 72 : 84}
            delay={0}
          />
          <div
            style={{
              fontSize: horizontal ? 28 : 34,
              color: brand.muted,
              fontWeight: 600,
              letterSpacing: 2,
            }}
          >
            min de permanência
          </div>
        </div>
      </RevealUp>

      <div
        style={{
          width: `${dividerWidth}%`,
          height: 2,
          backgroundColor: brand.cyan,
          opacity: 0.4,
          margin: horizontal ? '30px 0' : '40px 0',
        }}
      />

      <RevealUp delay={20}>
        <div
          style={{
            display: 'flex',
            flexDirection: horizontal ? 'row' : 'column',
            alignItems: 'center',
            gap: horizontal ? 60 : 40,
          }}
        >
          <NumberPunch
            value="4x"
            color={brand.orange}
            fontSize={horizontal ? 72 : 84}
            delay={20}
          />
          <div
            style={{
              fontSize: horizontal ? 28 : 34,
              color: brand.muted,
              fontWeight: 600,
              letterSpacing: 2,
            }}
          >
            retorno por visita
          </div>
        </div>
      </RevealUp>

      <div
        style={{
          width: `${dividerWidth}%`,
          height: 2,
          backgroundColor: brand.cyan,
          opacity: 0.4,
          margin: horizontal ? '30px 0' : '40px 0',
        }}
      />

      <RevealUp delay={40}>
        <div
          style={{
            display: 'flex',
            flexDirection: horizontal ? 'row' : 'column',
            alignItems: 'center',
            gap: horizontal ? 60 : 40,
          }}
        >
          <NumberPunch
            value="R$40–120"
            color={brand.cyan}
            fontSize={horizontal ? 72 : 84}
            delay={40}
          />
          <div
            style={{
              fontSize: horizontal ? 28 : 34,
              color: brand.muted,
              fontWeight: 600,
              letterSpacing: 2,
            }}
          >
            ticket médio
          </div>
        </div>
      </RevealUp>
    </AbsoluteFill>
  );
};

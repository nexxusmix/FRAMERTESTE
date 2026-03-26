import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {RevealUp} from '../components/RevealUp';
import {NumberPunch} from '../components/NumberPunch';
import {LineDivider} from '../components/LineDivider';
import {GridOverlay} from '../components/GridOverlay';
import {brand} from '../Porto153Video';

type Props = {horizontal?: boolean};

const metrics = [
  {value: '30–60', label: 'min de permanência', color: brand.offWhite, icon: '⏱'},
  {value: '4x', label: 'retorno por visita', color: brand.orange, icon: '↻'},
  {value: 'R$40–120', label: 'ticket médio', color: brand.cyan, icon: '$'},
];

export const SceneEconomics: React.FC<Props> = ({horizontal}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: brand.bg}}>
      <GridOverlay color="rgba(47, 167, 217, 0.03)" />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: horizontal ? '60px 160px' : '80px',
        }}
      >
        {/* Title */}
        <RevealUp style={{marginBottom: horizontal ? 40 : 70, textAlign: 'center'}}>
          <div
            style={{
              fontSize: horizontal ? 32 : 40,
              color: brand.muted,
              letterSpacing: 4,
              fontWeight: 600,
              textTransform: 'uppercase',
            }}
          >
            Lógica Econômica
          </div>
        </RevealUp>

        {/* Metrics */}
        <div
          style={{
            display: 'flex',
            flexDirection: horizontal ? 'row' : 'column',
            alignItems: 'center',
            gap: horizontal ? 0 : 0,
            width: '100%',
            justifyContent: 'center',
          }}
        >
          {metrics.map((m, i) => {
            const cardReveal = spring({
              frame: frame - 10 - i * 15,
              fps,
              config: {damping: 18, stiffness: 100, mass: 0.9},
            });

            return (
              <React.Fragment key={i}>
                {i > 0 && (
                  <div
                    style={{
                      margin: horizontal ? '0 30px' : '0 auto',
                      ...(horizontal
                        ? {width: 2, height: 100, backgroundColor: brand.cyan, opacity: 0.2}
                        : {width: '60%', height: 2, backgroundColor: brand.cyan, opacity: 0.2, margin: '25px auto'}),
                    }}
                  />
                )}
                <div
                  style={{
                    textAlign: 'center',
                    opacity: cardReveal,
                    transform: `translateY(${interpolate(cardReveal, [0, 1], [30, 0])}px)`,
                    flex: horizontal ? 1 : undefined,
                    padding: horizontal ? '0' : '10px 0',
                  }}
                >
                  {/* Geometric accent circle */}
                  <svg width="50" height="50" viewBox="0 0 50 50" style={{marginBottom: 10}}>
                    <circle
                      cx="25"
                      cy="25"
                      r="22"
                      fill="none"
                      stroke={m.color}
                      strokeWidth="1.5"
                      opacity="0.4"
                      strokeDasharray={`${cardReveal * 140}`}
                    />
                    <circle cx="25" cy="25" r="4" fill={m.color} opacity={cardReveal} />
                  </svg>

                  <NumberPunch
                    value={m.value}
                    delay={10 + i * 15}
                    color={m.color}
                    fontSize={horizontal ? 56 : 72}
                  />
                  <div
                    style={{
                      fontSize: horizontal ? 22 : 28,
                      color: brand.muted,
                      fontWeight: 500,
                      letterSpacing: 2,
                      marginTop: 8,
                    }}
                  >
                    {m.label}
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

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
import {brand} from '../Porto153Video';

const nums = ['88', '72', '65', '58', '42'];
const labels = ['Combustível', 'Alimentação', 'Descanso', 'Serviços', 'Conveniência'];

type Props = {horizontal?: boolean};

export const SceneProof: React.FC<Props> = ({horizontal}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.bg,
        padding: horizontal ? '80px 160px' : '180px 90px',
        justifyContent: 'center',
      }}
    >
      {/* Animated percentage bars behind numbers */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: horizontal ? 16 : 24,
          marginBottom: horizontal ? 40 : 80,
        }}
      >
        {nums.map((n, i) => {
          const barProgress = spring({
            frame: frame - i * 8,
            fps,
            config: {damping: 18, stiffness: 100, mass: 0.8},
          });
          const barWidth = interpolate(barProgress, [0, 1], [0, Number(n)]);

          return (
            <div key={n} style={{position: 'relative'}}>
              {/* Background bar */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: 0,
                  transform: 'translateY(-50%)',
                  width: `${barWidth}%`,
                  height: horizontal ? 50 : 70,
                  backgroundColor: i === 0 ? brand.orange : brand.cyan,
                  opacity: 0.1,
                  borderRadius: 4,
                }}
              />
              {/* Number + label row */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: horizontal ? 20 : 24,
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <NumberPunch
                  value={n}
                  delay={i * 8}
                  color={i === 0 ? brand.orange : brand.offWhite}
                  fontSize={horizontal ? 72 : 90}
                />
                <RevealUp delay={i * 8 + 4}>
                  <span
                    style={{
                      fontSize: horizontal ? 22 : 28,
                      color: brand.muted,
                      fontWeight: 500,
                      letterSpacing: 1,
                    }}
                  >
                    {labels[i]}
                  </span>
                </RevealUp>
              </div>
            </div>
          );
        })}
      </div>

      <LineDivider color={brand.orange} delay={45} width={horizontal ? 20 : 30} />

      <RevealUp delay={50} style={{marginTop: horizontal ? 24 : 40}}>
        <div
          style={{
            fontSize: horizontal ? 56 : 72,
            lineHeight: 1,
            color: brand.offWhite,
            fontWeight: 700,
            fontFamily: 'Georgia, "Times New Roman", serif',
          }}
        >
          Todos os motivos
          <br />
          de parada.
        </div>
      </RevealUp>

      <RevealUp delay={65} style={{marginTop: 16}}>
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

import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {RevealUp} from '../components/RevealUp';
import {GridOverlay} from '../components/GridOverlay';
import {AnchorIcon} from '../components/AnchorIcon';
import {LineDivider} from '../components/LineDivider';
import {brand} from '../Porto153Video';

type Props = {horizontal?: boolean};

export const SceneInfra: React.FC<Props> = ({horizontal}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Blueprint-style architectural grid
  const gridReveal = spring({
    frame,
    fps,
    config: {damping: 30, stiffness: 50, mass: 1.5},
  });

  return (
    <AbsoluteFill style={{backgroundColor: brand.bg}}>
      <GridOverlay color="rgba(47, 167, 217, 0.05)" />

      {/* Blueprint building wireframe */}
      <AbsoluteFill
        style={{
          opacity: gridReveal * 0.12,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <svg
          width={horizontal ? '60%' : '80%'}
          height={horizontal ? '70%' : '50%'}
          viewBox="0 0 800 600"
        >
          {/* Building outline */}
          <rect x="150" y="100" width="500" height="450" fill="none" stroke={brand.cyan} strokeWidth="1.5" />
          {/* Floor lines */}
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1="150"
              y1={100 + i * 90}
              x2="650"
              y2={100 + i * 90}
              stroke={brand.cyan}
              strokeWidth="0.5"
              opacity={spring({
                frame: frame - i * 6,
                fps,
                config: {damping: 20, stiffness: 100, mass: 0.5},
              })}
            />
          ))}
          {/* Column lines */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line
              key={i}
              x1={150 + i * 100}
              y1="100"
              x2={150 + i * 100}
              y2="550"
              stroke={brand.cyan}
              strokeWidth="0.5"
              opacity={spring({
                frame: frame - 10 - i * 4,
                fps,
                config: {damping: 20, stiffness: 100, mass: 0.5},
              })}
            />
          ))}
          {/* Entrance arch */}
          <path
            d="M350 550 L350 420 Q400 380 450 420 L450 550"
            fill="none"
            stroke={brand.orange}
            strokeWidth="2"
          />
        </svg>
      </AbsoluteFill>

      {/* Anchor icon watermark */}
      <div
        style={{
          position: 'absolute',
          bottom: horizontal ? 60 : 140,
          right: horizontal ? 120 : 60,
          opacity: 0.08,
        }}
      >
        <AnchorIcon
          color={brand.cyan}
          accentColor={brand.orange}
          delay={20}
          size={horizontal ? 200 : 280}
        />
      </div>

      <AbsoluteFill
        style={{
          padding: horizontal ? '80px 160px' : '150px 90px',
          justifyContent: 'center',
        }}
      >
        <RevealUp>
          <div
            style={{
              fontSize: horizontal ? 58 : 74,
              color: brand.offWhite,
              fontWeight: 700,
              lineHeight: 1,
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            Ele passa a
            <br />
            capturar <span style={{color: brand.cyan}}>decisão.</span>
          </div>
        </RevealUp>

        <div style={{margin: `${horizontal ? 30 : 45}px 0`}}>
          <LineDivider color={brand.orange} delay={24} width={horizontal ? 18 : 25} />
        </div>

        <RevealUp delay={28}>
          <div
            style={{
              fontSize: horizontal ? 38 : 48,
              color: brand.muted,
              fontWeight: 600,
              marginBottom: 20,
            }}
          >
            Não é ativo oportunista.
          </div>
        </RevealUp>

        <RevealUp delay={42}>
          <div
            style={{
              fontSize: horizontal ? 46 : 58,
              color: brand.orange,
              fontWeight: 700,
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            É infraestrutura planejada.
          </div>
        </RevealUp>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

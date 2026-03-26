import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {RevealUp} from '../components/RevealUp';
import {GridOverlay} from '../components/GridOverlay';
import {AnchorIcon} from '../components/AnchorIcon';
import {LineDivider} from '../components/LineDivider';
import {brand} from '../Porto153Video';

type Props = {horizontal?: boolean};

export const SceneIntro: React.FC<Props> = ({horizontal}) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 180], [1.04, 1], {
    extrapolateRight: 'clamp',
  });

  // Subtle line that draws across top
  const lineWidth = interpolate(frame, [0, 40], [0, 100], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.bg,
        transform: `scale(${scale})`,
      }}
    >
      <GridOverlay color="rgba(47, 167, 217, 0.04)" />

      {/* Geometric accent: top-right corner */}
      <div
        style={{
          position: 'absolute',
          top: horizontal ? 40 : 80,
          right: horizontal ? 80 : 60,
          opacity: 0.15,
        }}
      >
        <AnchorIcon
          color={brand.cyan}
          accentColor={brand.offWhite}
          delay={10}
          size={horizontal ? 160 : 220}
        />
      </div>

      {/* Top accent line */}
      <div
        style={{
          position: 'absolute',
          top: horizontal ? 60 : 120,
          left: horizontal ? 160 : 110,
          width: `${lineWidth * 0.3}%`,
          height: 3,
          backgroundColor: brand.cyan,
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          padding: horizontal ? '80px 160px' : '180px 110px',
        }}
      >
        <RevealUp
          style={{
            fontSize: horizontal ? 28 : 36,
            color: brand.offWhite,
            opacity: 0.75,
            letterSpacing: 4,
            marginBottom: horizontal ? 30 : 50,
            fontWeight: 600,
            textTransform: 'uppercase',
          }}
        >
          Porto 153 | Âncora de Jornadas
        </RevealUp>

        <RevealUp delay={8}>
          <div
            style={{
              fontSize: horizontal ? 80 : 120,
              lineHeight: 0.95,
              color: brand.cyan,
              fontWeight: 700,
              textTransform: 'uppercase',
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            A demanda
            <br />
            não precisa
            <br />
            ser criada.
          </div>
        </RevealUp>

        <div style={{margin: `${horizontal ? 20 : 35}px 0`}}>
          <LineDivider color={brand.orange} delay={50} width={horizontal ? 25 : 40} />
        </div>

        <RevealUp delay={60} style={{marginTop: horizontal ? 10 : 20}}>
          <div
            style={{
              fontSize: horizontal ? 62 : 92,
              lineHeight: 0.98,
              color: brand.offWhite,
              fontWeight: 700,
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            Precisa ser
            <br />
            <span style={{color: brand.orange}}>capturada.</span>
          </div>
        </RevealUp>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

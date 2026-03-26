import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {RevealUp} from '../components/RevealUp';
import {brand} from '../Porto153Video';

type Props = {horizontal?: boolean};

export const SceneOutro: React.FC<Props> = ({horizontal}) => {
  const frame = useCurrentFrame();

  const glowOpacity = interpolate(frame, [60, 120], [0, 0.15], {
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
      {/* Subtle radial glow behind logo */}
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${brand.cyan} 0%, transparent 70%)`,
          opacity: glowOpacity,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -60%)',
        }}
      />

      <RevealUp>
        <Img
          src={staticFile('IMG_0201.jpg')}
          style={{
            width: horizontal ? 400 : 520,
            objectFit: 'contain',
            marginBottom: horizontal ? 50 : 80,
          }}
        />
      </RevealUp>

      <RevealUp delay={12}>
        <div
          style={{
            fontSize: horizontal ? 64 : 86,
            lineHeight: 0.98,
            color: brand.offWhite,
            fontWeight: 700,
            textAlign: 'center',
          }}
        >
          A parada que
          <br />
          vira destino.
        </div>
      </RevealUp>

      <RevealUp delay={28} style={{marginTop: horizontal ? 40 : 60}}>
        <div
          style={{
            fontSize: horizontal ? 28 : 34,
            color: brand.cyan,
            letterSpacing: 2,
            textAlign: 'center',
          }}
        >
          Conheça mais
          <br />
          Entenda a oportunidade
        </div>
      </RevealUp>
    </AbsoluteFill>
  );
};

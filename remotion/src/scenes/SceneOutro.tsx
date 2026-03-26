import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {RevealUp} from '../components/RevealUp';
import {AnchorIcon} from '../components/AnchorIcon';
import {LineDivider} from '../components/LineDivider';
import {brand} from '../Porto153Video';

type Props = {horizontal?: boolean};

export const SceneOutro: React.FC<Props> = ({horizontal}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const glowPulse = Math.sin(frame * 0.04) * 0.05 + 0.12;

  const logoReveal = spring({
    frame,
    fps,
    config: {damping: 20, stiffness: 60, mass: 1.2},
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
      {/* Radial glow */}
      <div
        style={{
          position: 'absolute',
          width: horizontal ? 500 : 700,
          height: horizontal ? 500 : 700,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${brand.cyan} 0%, transparent 70%)`,
          opacity: glowPulse * logoReveal,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -55%)',
        }}
      />

      {/* Animated concentric rings */}
      {[1, 2, 3].map((ring) => {
        const ringProgress = spring({
          frame: frame - ring * 15,
          fps,
          config: {damping: 25, stiffness: 60, mass: 1},
        });
        return (
          <div
            key={ring}
            style={{
              position: 'absolute',
              width: ring * (horizontal ? 180 : 240),
              height: ring * (horizontal ? 180 : 240),
              borderRadius: '50%',
              border: `1px solid ${brand.cyan}`,
              opacity: ringProgress * 0.1,
              top: '50%',
              left: '50%',
              transform: `translate(-50%, -55%) scale(${ringProgress})`,
            }}
          />
        );
      })}

      {/* Logo / Brand icon */}
      <div style={{marginBottom: horizontal ? 30 : 50}}>
        <AnchorIcon
          color={brand.offWhite}
          accentColor={brand.cyan}
          delay={5}
          size={horizontal ? 200 : 280}
        />
      </div>

      {/* Brand text */}
      <RevealUp delay={15}>
        <div
          style={{
            fontSize: horizontal ? 72 : 96,
            fontWeight: 800,
            color: brand.offWhite,
            textAlign: 'center',
            letterSpacing: 6,
            fontFamily: 'Georgia, "Times New Roman", serif',
          }}
        >
          PORTO 153
        </div>
      </RevealUp>

      <div style={{margin: `${horizontal ? 20 : 30}px 0`, width: '100%'}}>
        <LineDivider color={brand.orange} delay={25} width={horizontal ? 15 : 20} />
      </div>

      <RevealUp delay={30}>
        <div
          style={{
            fontSize: horizontal ? 52 : 68,
            lineHeight: 1.05,
            color: brand.offWhite,
            fontWeight: 700,
            textAlign: 'center',
            fontFamily: 'Georgia, "Times New Roman", serif',
          }}
        >
          A parada que
          <br />
          vira <span style={{color: brand.orange}}>destino.</span>
        </div>
      </RevealUp>

      <RevealUp delay={50} style={{marginTop: horizontal ? 30 : 50}}>
        <div
          style={{
            fontSize: horizontal ? 24 : 30,
            color: brand.cyan,
            letterSpacing: 3,
            textAlign: 'center',
            lineHeight: 1.8,
          }}
        >
          CONHEÇA MAIS
          <br />
          ENTENDA A OPORTUNIDADE
        </div>
      </RevealUp>

      {/* Corner accents */}
      {['topLeft', 'topRight', 'bottomLeft', 'bottomRight'].map((corner) => {
        const isTop = corner.includes('top');
        const isLeft = corner.includes('Left');
        return (
          <div
            key={corner}
            style={{
              position: 'absolute',
              top: isTop ? 40 : undefined,
              bottom: !isTop ? 40 : undefined,
              left: isLeft ? 40 : undefined,
              right: !isLeft ? 40 : undefined,
              width: 40,
              height: 40,
              borderTop: isTop ? `2px solid ${brand.cyan}` : 'none',
              borderBottom: !isTop ? `2px solid ${brand.cyan}` : 'none',
              borderLeft: isLeft ? `2px solid ${brand.cyan}` : 'none',
              borderRight: !isLeft ? `2px solid ${brand.cyan}` : 'none',
              opacity: logoReveal * 0.4,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

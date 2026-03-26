import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {RevealUp} from '../components/RevealUp';
import {GradientVignette} from '../components/GradientVignette';
import {brand} from '../Porto153Video';

type Props = {horizontal?: boolean};

export const SceneDecision: React.FC<Props> = ({horizontal}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Animated road/highway visual — converging lines
  const roadProgress = spring({
    frame,
    fps,
    config: {damping: 30, stiffness: 60, mass: 1.5},
  });

  const perspectiveDrift = interpolate(frame, [0, 330], [0, -30], {
    extrapolateRight: 'clamp',
  });

  // Pulsing marker dot
  const pulse = Math.sin(frame * 0.08) * 0.3 + 0.7;

  return (
    <AbsoluteFill style={{backgroundColor: brand.bg}}>
      {/* Converging highway lines — abstract road representation */}
      <AbsoluteFill style={{opacity: roadProgress * 0.25}}>
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1080 1920"
          style={{transform: `translateY(${perspectiveDrift}px)`}}
        >
          {/* Road edge lines */}
          <line x1="0" y1="1920" x2="540" y2="600" stroke={brand.muted} strokeWidth="2" opacity="0.5" />
          <line x1="1080" y1="1920" x2="540" y2="600" stroke={brand.muted} strokeWidth="2" opacity="0.5" />
          {/* Center dashes */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const dashProgress = spring({
              frame: frame - i * 4,
              fps,
              config: {damping: 20, stiffness: 100, mass: 0.6},
            });
            const y1 = 1920 - i * 180;
            const y2 = y1 - 80;
            const xCenter = 540;
            const spread = interpolate(y1, [600, 1920], [0, 1]);
            return (
              <line
                key={i}
                x1={xCenter}
                y1={y1}
                x2={xCenter}
                y2={y2}
                stroke={brand.cyan}
                strokeWidth={interpolate(spread, [0, 1], [2, 4])}
                opacity={dashProgress * 0.6}
              />
            );
          })}
          {/* Vanishing point glow */}
          <circle cx="540" cy="600" r="80" fill={brand.cyan} opacity="0.08" />
          <circle cx="540" cy="600" r="30" fill={brand.cyan} opacity="0.15" />
          <circle cx="540" cy="600" r="8" fill={brand.offWhite} opacity="0.9" />
        </svg>
      </AbsoluteFill>

      <GradientVignette color={brand.bg} direction="up" />

      {/* Location marker — geometric pin */}
      <div
        style={{
          position: 'absolute',
          top: horizontal ? '20%' : '25%',
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
        }}
      >
        <svg width="60" height="80" viewBox="0 0 60 80">
          <path
            d="M30 0 C46.5 0 60 13.5 60 30 C60 52.5 30 80 30 80 C30 80 0 52.5 0 30 C0 13.5 13.5 0 30 0Z"
            fill="none"
            stroke={brand.orange}
            strokeWidth="2.5"
            opacity={pulse}
          />
          <circle cx="30" cy="30" r="10" fill={brand.orange} opacity={pulse} />
        </svg>
      </div>

      <AbsoluteFill
        style={{
          padding: horizontal ? '60px 160px' : '130px 90px',
          justifyContent: 'space-between',
        }}
      >
        <RevealUp>
          <div
            style={{
              fontSize: horizontal ? 28 : 34,
              color: brand.muted,
              letterSpacing: 4,
              fontWeight: 600,
            }}
          >
            KM 32 · BR-153/060
          </div>
        </RevealUp>

        <div>
          <RevealUp delay={18}>
            <div
              style={{
                fontSize: horizontal ? 64 : 88,
                lineHeight: 0.95,
                color: brand.offWhite,
                fontWeight: 700,
                fontFamily: 'Georgia, "Times New Roman", serif',
              }}
            >
              O fluxo
              <br />
              já existe.
            </div>
          </RevealUp>

          <RevealUp delay={38} style={{marginTop: 24}}>
            <div
              style={{
                fontSize: horizontal ? 64 : 88,
                lineHeight: 0.95,
                color: brand.cyan,
                fontWeight: 700,
                fontFamily: 'Georgia, "Times New Roman", serif',
              }}
            >
              A decisão
              <br />
              também.
            </div>
          </RevealUp>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

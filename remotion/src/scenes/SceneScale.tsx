import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {RevealUp} from '../components/RevealUp';
import {NumberPunch} from '../components/NumberPunch';
import {CountUp} from '../components/CountUp';
import {LineDivider} from '../components/LineDivider';
import {GridOverlay} from '../components/GridOverlay';
import {brand} from '../Porto153Video';

type Props = {horizontal?: boolean};

export const SceneScale: React.FC<Props> = ({horizontal}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Animated bar chart behind the number
  const bars = [0.6, 0.75, 0.85, 0.65, 0.9, 1.0];

  return (
    <AbsoluteFill style={{backgroundColor: brand.bg}}>
      <GridOverlay color="rgba(230, 106, 78, 0.03)" delay={5} />

      {/* Abstract bar chart in background */}
      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          alignItems: 'flex-end',
          padding: horizontal ? '0 160px 80px 0' : '0 90px 200px 0',
          opacity: 0.12,
        }}
      >
        <div style={{display: 'flex', alignItems: 'flex-end', gap: horizontal ? 16 : 20}}>
          {bars.map((h, i) => {
            const barProgress = spring({
              frame: frame - i * 5,
              fps,
              config: {damping: 15, stiffness: 100, mass: 0.8},
            });
            const barHeight = interpolate(barProgress, [0, 1], [0, h * (horizontal ? 300 : 500)]);
            return (
              <div
                key={i}
                style={{
                  width: horizontal ? 40 : 50,
                  height: barHeight,
                  backgroundColor: i === bars.length - 1 ? brand.orange : brand.cyan,
                  borderRadius: 4,
                }}
              />
            );
          })}
        </div>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          padding: horizontal ? '80px 160px' : '160px 90px',
        }}
      >
        <RevealUp>
          <div
            style={{
              fontSize: horizontal ? 180 : 240,
              color: brand.orange,
              fontWeight: 800,
              lineHeight: 0.9,
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            <CountUp from={0} to={1} color={brand.orange} fontSize={horizontal ? 180 : 240} prefix="+" suffix="M" />
          </div>
        </RevealUp>

        <RevealUp delay={15}>
          <div
            style={{
              fontSize: horizontal ? 56 : 72,
              color: brand.offWhite,
              fontWeight: 600,
              marginTop: 20,
            }}
          >
            veículos/mês
          </div>
        </RevealUp>

        <div style={{margin: '30px 0'}}>
          <LineDivider color={brand.cyan} delay={22} width={horizontal ? 20 : 30} />
        </div>

        <RevealUp delay={30}>
          <div
            style={{
              fontSize: horizontal ? 34 : 42,
              color: brand.muted,
              letterSpacing: 4,
              fontWeight: 600,
            }}
          >
            5ª MAIOR RODOVIA DO BRASIL
          </div>
        </RevealUp>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {
  from: number;
  to: number;
  delay?: number;
  color: string;
  fontSize?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};

/**
 * Animated counter that rolls from `from` to `to`.
 */
export const CountUp: React.FC<Props> = ({
  from,
  to,
  delay = 0,
  color,
  fontSize = 120,
  prefix = '',
  suffix = '',
  decimals = 0,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: {damping: 25, stiffness: 80, mass: 1},
  });

  const value = interpolate(progress, [0, 1], [from, to]);
  const opacity = interpolate(progress, [0, 0.1], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(progress, [0.8, 1], [1, 1], {
    extrapolateLeft: 'clamp',
  });

  return (
    <div
      style={{
        fontSize,
        fontWeight: 800,
        color,
        opacity,
        transform: `scale(${scale})`,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </div>
  );
};

import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

type Props = {
  color: string;
  direction?: 'up' | 'down';
};

/**
 * Animated gradient vignette for premium feel.
 */
export const GradientVignette: React.FC<Props> = ({
  color,
  direction = 'down',
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const gradient =
    direction === 'down'
      ? `linear-gradient(180deg, transparent 0%, ${color} 100%)`
      : `linear-gradient(0deg, transparent 0%, ${color} 100%)`;

  return (
    <AbsoluteFill
      style={{
        background: gradient,
        opacity,
      }}
    />
  );
};

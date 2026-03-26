import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

type Props = {
  color?: string;
  delay?: number;
};

/**
 * Animated grid of subtle horizontal and vertical lines
 * that drift slowly — gives depth to flat backgrounds.
 */
export const GridOverlay: React.FC<Props> = ({
  color = 'rgba(47, 167, 217, 0.06)',
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const opacity = spring({
    frame: frame - delay,
    fps,
    config: {damping: 30, stiffness: 60, mass: 1.5},
  });

  const drift = interpolate(frame, [0, 600], [0, -40], {
    extrapolateRight: 'clamp',
  });

  const lines = [];
  for (let i = 0; i < 20; i++) {
    lines.push(
      <div
        key={`h-${i}`}
        style={{
          position: 'absolute',
          top: `${i * 5.5}%`,
          left: 0,
          right: 0,
          height: 1,
          backgroundColor: color,
          transform: `translateY(${drift}px)`,
        }}
      />,
    );
    lines.push(
      <div
        key={`v-${i}`}
        style={{
          position: 'absolute',
          left: `${i * 5.5}%`,
          top: 0,
          bottom: 0,
          width: 1,
          backgroundColor: color,
          transform: `translateX(${drift * 0.5}px)`,
        }}
      />,
    );
  }

  return (
    <AbsoluteFill style={{opacity, overflow: 'hidden'}}>{lines}</AbsoluteFill>
  );
};

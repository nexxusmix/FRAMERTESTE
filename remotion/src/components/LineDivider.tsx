import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {
  color: string;
  delay?: number;
  width?: number;
};

/**
 * Animated horizontal line divider that expands from center.
 */
export const LineDivider: React.FC<Props> = ({
  color,
  delay = 0,
  width = 100,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: {damping: 20, stiffness: 100, mass: 0.8},
  });

  const w = interpolate(progress, [0, 1], [0, width]);

  return (
    <div
      style={{
        width: `${w}%`,
        height: 2,
        backgroundColor: color,
        margin: '0 auto',
      }}
    />
  );
};

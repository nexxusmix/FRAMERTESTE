import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {
  value: string;
  delay?: number;
  color: string;
  fontSize?: number;
};

export const NumberPunch: React.FC<Props> = ({
  value,
  delay = 0,
  color,
  fontSize = 120,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const scaleSpring = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 12,
      stiffness: 200,
      mass: 0.8,
    },
  });

  const scale = interpolate(scaleSpring, [0, 1], [1.6, 1]);
  const opacity = interpolate(scaleSpring, [0, 1], [0, 1]);

  return (
    <div
      style={{
        fontSize,
        fontWeight: 800,
        color,
        transform: `scale(${scale})`,
        opacity,
        display: 'inline-block',
      }}
    >
      {value}
    </div>
  );
};

import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {
  children: React.ReactNode;
  delay?: number;
};

export const KeyholeMask: React.FC<Props> = ({children, delay = 0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const reveal = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 20,
      stiffness: 80,
      mass: 1.2,
    },
  });

  const clipSize = interpolate(reveal, [0, 1], [0, 100]);

  return (
    <div
      style={{
        clipPath: `inset(${50 - clipSize / 2}% ${50 - clipSize / 2}% ${50 - clipSize / 2}% ${50 - clipSize / 2}%)`,
        width: '100%',
        height: '100%',
      }}
    >
      {children}
    </div>
  );
};

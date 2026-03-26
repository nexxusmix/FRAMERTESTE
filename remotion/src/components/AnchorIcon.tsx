import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {
  color: string;
  accentColor: string;
  delay?: number;
  size?: number;
};

/**
 * Animated geometric anchor/keyhole icon — the brand motif.
 * Pure SVG, no external images.
 */
export const AnchorIcon: React.FC<Props> = ({
  color,
  accentColor,
  delay = 0,
  size = 300,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const reveal = spring({
    frame: frame - delay,
    fps,
    config: {damping: 20, stiffness: 100, mass: 1},
  });

  const rotate = interpolate(frame, [delay, delay + 120], [0, 360], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const strokeDash = interpolate(reveal, [0, 1], [800, 0]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      style={{opacity: reveal}}
    >
      {/* Outer ring */}
      <circle
        cx="100"
        cy="100"
        r="90"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeDasharray="800"
        strokeDashoffset={strokeDash}
      />
      {/* Inner geometric keyhole shape */}
      <path
        d="M100 35 L100 35 C125 35 145 55 145 80 C145 98 135 113 120 120 L130 170 L70 170 L80 120 C65 113 55 98 55 80 C55 55 75 35 100 35Z"
        fill="none"
        stroke={accentColor}
        strokeWidth="3"
        strokeDasharray="800"
        strokeDashoffset={strokeDash}
        strokeLinejoin="round"
      />
      {/* Center dot */}
      <circle
        cx="100"
        cy="80"
        r={interpolate(reveal, [0, 1], [0, 12])}
        fill={accentColor}
      />
      {/* Rotating accent diamond */}
      <g
        transform={`translate(100, 100) rotate(${rotate})`}
        opacity={reveal * 0.3}
      >
        <rect
          x="-70"
          y="-70"
          width="140"
          height="140"
          fill="none"
          stroke={color}
          strokeWidth="1"
        />
      </g>
    </svg>
  );
};

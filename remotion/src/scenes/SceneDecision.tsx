import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {RevealUp} from '../components/RevealUp';
import {KeyholeMask} from '../components/KeyholeMask';
import {brand} from '../Porto153Video';

type Props = {horizontal?: boolean};

export const SceneDecision: React.FC<Props> = ({horizontal}) => {
  const frame = useCurrentFrame();

  const zoom = interpolate(frame, [0, 330], [1.08, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: brand.bg}}>
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <KeyholeMask delay={5}>
          <Img
            src={staticFile('IMG_0200.jpg')}
            style={{
              width: horizontal ? 1920 : 900,
              height: horizontal ? 1080 : 1400,
              objectFit: 'cover',
              transform: `scale(${zoom})`,
              opacity: 0.6,
            }}
          />
        </KeyholeMask>
      </AbsoluteFill>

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
              letterSpacing: 3,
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

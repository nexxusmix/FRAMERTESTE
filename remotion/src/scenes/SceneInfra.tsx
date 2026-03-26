import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {RevealUp} from '../components/RevealUp';
import {brand} from '../Porto153Video';

type Props = {horizontal?: boolean};

export const SceneInfra: React.FC<Props> = ({horizontal}) => {
  const frame = useCurrentFrame();

  const bgZoom = interpolate(frame, [0, 270], [1.05, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: brand.bg}}>
      <AbsoluteFill style={{opacity: 0.22}}>
        <Img
          src={staticFile('IMG_0203.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${bgZoom})`,
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          padding: horizontal ? '80px 160px' : '150px 90px',
          justifyContent: 'center',
        }}
      >
        <RevealUp>
          <div
            style={{
              fontSize: horizontal ? 58 : 74,
              color: brand.offWhite,
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            Ele passa a
            <br />
            capturar decisão.
          </div>
        </RevealUp>

        <RevealUp delay={28} style={{marginTop: horizontal ? 40 : 70}}>
          <div
            style={{
              fontSize: horizontal ? 38 : 48,
              color: brand.muted,
              fontWeight: 600,
              marginBottom: 20,
            }}
          >
            Não é ativo oportunista.
          </div>
        </RevealUp>

        <RevealUp delay={42}>
          <div
            style={{
              fontSize: horizontal ? 46 : 58,
              color: brand.orange,
              fontWeight: 700,
            }}
          >
            É infraestrutura planejada.
          </div>
        </RevealUp>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

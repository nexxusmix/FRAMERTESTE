import React from 'react';
import {Img, staticFile} from 'remotion';
import {RevealUp} from './RevealUp';
import {brand} from '../Porto153Video';

type Props = {
  delay?: number;
};

export const LogoLockup: React.FC<Props> = ({delay = 0}) => {
  return (
    <div style={{textAlign: 'center'}}>
      <RevealUp delay={delay}>
        <Img
          src={staticFile('IMG_0201.jpg')}
          style={{
            width: 520,
            objectFit: 'contain',
            marginBottom: 80,
          }}
        />
      </RevealUp>

      <RevealUp delay={delay + 12}>
        <div
          style={{
            fontSize: 86,
            lineHeight: 0.98,
            color: brand.offWhite,
            fontWeight: 700,
            textAlign: 'center',
          }}
        >
          A parada que
          <br />
          vira destino.
        </div>
      </RevealUp>

      <RevealUp delay={delay + 28} style={{marginTop: 60}}>
        <div
          style={{
            fontSize: 34,
            color: brand.cyan,
            letterSpacing: 2,
            textAlign: 'center',
          }}
        >
          Conheça mais
          <br />
          Entenda a oportunidade
        </div>
      </RevealUp>
    </div>
  );
};

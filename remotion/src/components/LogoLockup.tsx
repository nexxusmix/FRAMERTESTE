import React from 'react';
import {RevealUp} from './RevealUp';
import {AnchorIcon} from './AnchorIcon';
import {brand} from '../Porto153Video';

type Props = {
  delay?: number;
};

export const LogoLockup: React.FC<Props> = ({delay = 0}) => {
  return (
    <div style={{textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <RevealUp delay={delay}>
        <AnchorIcon
          color={brand.offWhite}
          accentColor={brand.cyan}
          delay={delay}
          size={280}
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
            fontFamily: 'Georgia, "Times New Roman", serif',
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

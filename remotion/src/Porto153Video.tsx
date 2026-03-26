import {AbsoluteFill, Sequence} from 'remotion';
import {SceneIntro} from './scenes/SceneIntro';
import {SceneScale} from './scenes/SceneScale';
import {SceneDecision} from './scenes/SceneDecision';
import {SceneProof} from './scenes/SceneProof';
import {SceneInfra} from './scenes/SceneInfra';
import {SceneEconomics} from './scenes/SceneEconomics';
import {SceneOutro} from './scenes/SceneOutro';

export const brand = {
  bg: '#07133D',
  cyan: '#2FA7D9',
  offWhite: '#E8E6E1',
  orange: '#E66A4E',
  muted: '#8D93A8',
};

type Props = {
  horizontal?: boolean;
};

export const Porto153Video: React.FC<Props> = ({horizontal = false}) => {
  const pad = horizontal ? '80px 120px' : undefined;

  return (
    <AbsoluteFill style={{backgroundColor: brand.bg}}>
      {/* 0s–6s: Abertura */}
      <Sequence from={0} durationInFrames={180}>
        <SceneIntro horizontal={horizontal} />
      </Sequence>

      {/* 6s–14s: Escala */}
      <Sequence from={180} durationInFrames={240}>
        <SceneScale horizontal={horizontal} />
      </Sequence>

      {/* 14s–25s: Decisão */}
      <Sequence from={420} durationInFrames={330}>
        <SceneDecision horizontal={horizontal} />
      </Sequence>

      {/* 25s–33s: Prova numérica */}
      <Sequence from={750} durationInFrames={240}>
        <SceneProof horizontal={horizontal} />
      </Sequence>

      {/* 33s–42s: Infraestrutura */}
      <Sequence from={990} durationInFrames={270}>
        <SceneInfra horizontal={horizontal} />
      </Sequence>

      {/* 42s–48s: Lógica econômica */}
      <Sequence from={1260} durationInFrames={180}>
        <SceneEconomics horizontal={horizontal} />
      </Sequence>

      {/* 48s–60s: Outro */}
      <Sequence from={1440} durationInFrames={360}>
        <SceneOutro horizontal={horizontal} />
      </Sequence>

      {/* 60s–80s: Segurança de duração */}
      <Sequence from={1800} durationInFrames={600}>
        <AbsoluteFill style={{backgroundColor: brand.bg}} />
      </Sequence>
    </AbsoluteFill>
  );
};

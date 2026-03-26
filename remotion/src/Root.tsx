import {Composition} from 'remotion';
import {Porto153Video} from './Porto153Video';

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="Porto153-Teaser-Vertical"
        component={Porto153Video}
        durationInFrames={2400}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Porto153-Teaser-Horizontal"
        component={Porto153Video}
        durationInFrames={2400}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{horizontal: true}}
      />
    </>
  );
};

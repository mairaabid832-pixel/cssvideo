import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CodeEditor} from './CodeEditor';
import {BrowserPreview} from './BrowserPreview';
import {SectionTitle} from './SectionTitle';
import {colors} from '../styles/theme';

export type Demo = {
  fileName?: string;
  /** The code that is typed AND rendered. One source of truth, so preview always matches code. */
  code: string;
  fontSize?: number;
  pageCss?: string;
  url?: string;
  /** Emulated screen width for media queries (default 760 = medium). */
  viewport?: number;
  /** 1-based lines to glow after typing finishes */
  highlightLines?: number[];
  typeFrom?: number;
  typeTo?: number;
  /** After typing: browser states over time (clicks, hover, JavaScript results). `at` = share of the scene. */
  states?: {at: number; html: string}[];
};

type Props = {title: string; subtitle?: string; demo: Demo};

export const LiveCodeScene: React.FC<Props> = ({title, subtitle, demo}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const from = (demo.typeFrom ?? 0.08) * durationInFrames;
  const to = (demo.typeTo ?? 0.6) * durationInFrames;
  const progress = interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  const typed = demo.code.slice(0, Math.floor(demo.code.length * progress));
  let html = progress >= 1 ? typed : typed.slice(0, typed.lastIndexOf('\n') + 1);

  let sinceChange = 999;
  if (demo.states && progress >= 1) {
    const frac = frame / durationInFrames;
    let idx = -1;
    demo.states.forEach((s, i) => {
      if (frac >= s.at) idx = i;
    });
    if (idx >= 0) {
      html = demo.states[idx].html;
      sinceChange = frame - Math.round(demo.states[idx].at * durationInFrames);
    }
  }
  const glow = interpolate(sinceChange, [0, 14], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const animT = sinceChange < 900 ? sinceChange / fps : undefined;

  const maxChars = Math.max(...demo.code.split('\n').map((l) => [...l].length));
  const fitFont = Math.max(15, Math.min(demo.fontSize ?? 24, Math.floor(695 / (0.6 * maxChars))));
  const enter = spring({frame, fps, config: {damping: 200}});
  const enterRight = spring({frame: frame - 10, fps, config: {damping: 200}});
  const push = interpolate(frame, [0, durationInFrames], [1, 1.03]);

  return (
    <AbsoluteFill style={{transform: `scale(${push})`}}>
      <div style={{position: 'absolute', left: 90, top: 56}}>
        <SectionTitle title={title} subtitle={subtitle} size={68} />
      </div>
      <div style={{position: 'absolute', left: 90, right: 90, top: 220, bottom: 175, display: 'flex', gap: 56, perspective: 2400}}>
        <div
          style={{
            flex: 1,
            minWidth: 0,
            opacity: enter,
            transform: `rotateY(${interpolate(enter, [0, 1], [18, 4])}deg) translateX(${interpolate(enter, [0, 1], [-120, 0])}px)`,
          }}
        >
          <CodeEditor code={demo.code} progress={progress} fileName={demo.fileName} fontSize={fitFont} highlightLines={progress >= 1 ? demo.highlightLines : []} />
        </div>
        <div
          style={{
            flex: 1,
            minWidth: 0,
            opacity: enterRight,
            borderRadius: 28,
            boxShadow: `0 0 ${glow * 140}px rgba(255,122,61,${glow * 0.85})`,
            transform: `rotateY(${interpolate(enterRight, [0, 1], [-18, -4])}deg) translateX(${interpolate(enterRight, [0, 1], [120, 0])}px)`,
          }}
        >
          <BrowserPreview html={html} pageCss={demo.pageCss} url={demo.url} viewport={demo.viewport} animT={animT} />
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 90,
          bottom: 150,
          width: interpolate(progress, [0, 1], [0, 1740]),
          height: 4,
          background: `linear-gradient(90deg, ${colors.cyan}, ${colors.violet})`,
          borderRadius: 2,
        }}
      />
    </AbsoluteFill>
  );
};

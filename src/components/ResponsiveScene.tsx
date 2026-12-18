import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SectionTitle} from './SectionTitle';
import {CodeEditor} from './CodeEditor';
import {BrowserPreview} from './BrowserPreview';
import {colors, fonts} from '../styles/theme';

type Props = {
  title: string;
  subtitle?: string;
  code: string;
  pageCss?: string;
  fontSize?: number;
};

/** Desktop -> tablet -> phone. The real W3.CSS media queries switch at 600 and 993 px of the emulated screen. */
export const ResponsiveScene: React.FC<Props> = ({title, subtitle, code, pageCss, fontSize = 22}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const f = frame / durationInFrames;
  const progress = interpolate(f, [0.05, 0.3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
  const ease = Easing.inOut(Easing.cubic);
  const cw = interpolate(f, [0.36, 0.5, 0.62, 0.78], [1020, 700, 700, 420], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const vw = Math.round(cw); // 1:1 pixels: 1020 = desktop, 700 = tablet, 420 = phone
  const typed = code.slice(0, Math.floor(code.length * progress));
  const previewHtml = progress >= 1 ? typed : typed.slice(0, typed.lastIndexOf('\n') + 1);
  const label = vw >= 993 ? 'Desktop' : vw >= 601 ? 'Tablet' : 'Phone';
  const maxChars = Math.max(...code.split('\n').map((l) => [...l].length));
  const fitFont = Math.max(14, Math.min(fontSize, Math.floor(535 / (0.6 * maxChars))));
  const enter = spring({frame, fps, config: {damping: 200}});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 56}}>
        <SectionTitle title={title} subtitle={subtitle} size={68} />
      </div>
      <div style={{position: 'absolute', left: 90, top: 230, width: 680, bottom: 175, opacity: enter}}>
        <CodeEditor code={code} progress={progress} fontSize={fitFont} fileName="index.html" />
      </div>
      <div style={{position: 'absolute', left: 800, right: 90, top: 230, bottom: 175, display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: 0}}>
        <div style={{fontFamily: fonts.mono, fontSize: 30, color: colors.cyan, marginBottom: 14}}>
          {label} · {vw}px
        </div>
        <div style={{width: cw, flex: 1, minHeight: 0}}>
          <BrowserPreview html={previewHtml} pageCss={pageCss} viewport={vw} boxWidth={cw - 2} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

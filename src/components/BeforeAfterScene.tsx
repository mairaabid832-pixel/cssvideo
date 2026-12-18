import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SectionTitle} from './SectionTitle';
import {BrowserPreview} from './BrowserPreview';
import {colors, fonts} from '../styles/theme';

/** Hook shot: the same HTML, plain, then dressed by one W3.CSS link. A sweep reveals the difference. */
export const BeforeAfterScene: React.FC<{title: string; subtitle?: string; html: string; linkLine: string}> = ({title, subtitle, html, linkLine}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const f = frame / durationInFrames;
  const sweep = interpolate(f, [0.3, 0.62], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const enter = spring({frame, fps, config: {damping: 200}});
  const chip = spring({frame: frame - Math.floor(durationInFrames * 0.3), fps, config: {damping: 14}});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 56}}>
        <SectionTitle title={title} subtitle={subtitle} size={68} />
      </div>
      <div style={{position: 'absolute', left: 360, width: 1200, top: 215, height: 610, opacity: enter, transform: `translateY(${interpolate(enter, [0, 1], [50, 0])}px)`}}>
        <div style={{position: 'absolute', inset: 0}}>
          <BrowserPreview html={html} plain viewport={1100} boxWidth={1198} url="moonkiln.shop" />
        </div>
        <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - sweep}% 0 0)`}}>
          <BrowserPreview html={html} viewport={1100} boxWidth={1198} url="moonkiln.shop" />
        </div>
        <div style={{position: 'absolute', top: 0, bottom: 0, left: `${sweep}%`, width: 4, background: colors.violet, boxShadow: `0 0 30px ${colors.violet}`, opacity: sweep > 0 && sweep < 100 ? 1 : 0}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 170, display: 'flex', justifyContent: 'center', opacity: chip, transform: `translateY(${interpolate(chip, [0, 1], [30, 0])}px)`}}>
        <div style={{fontFamily: fonts.mono, fontSize: 26, color: colors.str, padding: '12px 28px', borderRadius: 16, background: colors.panel, border: `1px solid ${colors.border}`}}>{linkLine}</div>
      </div>
    </AbsoluteFill>
  );
};

import React from 'react';
import {colors, fonts} from '../styles/theme';
import {siteFiles} from '../data/assets';
import {compile, W3_ALL} from '../engine/w3css';

export const PREVIEW_W = 842;

type Props = {
  /** Real HTML string. The preview renders exactly what the editor shows. */
  html: string;
  url?: string;
  /** Extra CSS applied inside the page (annotations); scoped and media-evaluated like W3.CSS */
  pageCss?: string;
  /** Emulated screen width in CSS px. Media queries are evaluated against it (small <= 600, medium 601-992, large >= 993). */
  viewport?: number;
  /** Pixel width of the preview box; the page is zoomed so viewport px fit into it */
  boxWidth?: number;
  files?: Record<string, string>;
  /** Seconds into CSS animations (frozen per frame so renders are deterministic). Omit to show the final state. */
  animT?: number;
  /** Render without W3.CSS (browser defaults) */
  plain?: boolean;
};

const closeStyle = (h: string) => (h.lastIndexOf('<style') > h.lastIndexOf('</style>') ? h + '</style>' : h);

export const prepareHtml = (html: string, files: Record<string, string>, vw: number) => {
  let h = closeStyle(html)
    .replace(/<link[^>]*>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<script[\s\S]*$/i, '');
  let bodyClass = '';
  let bodyStyle = '';
  h = h
    .replace(/<body([^>]*)>/i, (_m: string, a: string) => {
      bodyClass = /class="([^"]*)"/.exec(a)?.[1] ?? '';
      bodyStyle = /style="([^"]*)"/.exec(a)?.[1] ?? '';
      return '';
    })
    .replace(/<\/body>/i, '');
  h = h.replace(/<style>([\s\S]*?)<\/style>/gi, (_m: string, c: string) => `<style>${compile(c, vw)}</style>`);
  h = h.replace(/(src|href)="([^"]+)"/g, (m: string, a: string, p: string) => (files[p] ? `${a}="${files[p]}"` : m));
  return {html: h, bodyClass, bodyStyle};
};

const BASE = `
  .page{min-height:100%;position:relative}
  .page head,.page title,.page meta{display:none}
  .page [data-hover]{}
`;

export const BrowserPreview: React.FC<Props> = ({html, url = 'moonkiln.shop', pageCss = '', viewport = 640, boxWidth = PREVIEW_W - 2, files = siteFiles, animT, plain = false}) => {
  const zoom = boxWidth / viewport;
  const prepared = prepareHtml(html, files, viewport);
  const css =
    BASE +
    (plain ? '.page{font-family:Times New Roman,serif;font-size:16px}.page h1{font-size:2em}.page ul{padding-left:40px}' : compile(W3_ALL, viewport)) +
    compile(pageCss, viewport) +
    (animT !== undefined && animT < 50 ? `.page *{animation-play-state:paused!important;animation-delay:-${animT.toFixed(3)}s!important}` : '');
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        borderRadius: 28,
        overflow: 'hidden',
        background: '#fff',
        border: `1px solid ${colors.border}`,
        boxShadow: `0 0 90px rgba(255,122,61,0.18)`,
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '14px 22px', background: '#ece8f4', flex: 'none'}}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
          <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />
        ))}
        <div style={{flex: 1, marginLeft: 14, background: '#fff', borderRadius: 16, padding: '6px 18px', fontFamily: fonts.sans, fontSize: 20, color: '#5b5470'}}>
          {url}
        </div>
      </div>
      <div style={{flex: 1, overflow: 'hidden', position: 'relative', transform: 'translateZ(0)', background: prepared.bodyClass.includes('w3-dark-mode') ? '#121212' : '#fff'}}>
        <style>{css}</style>
        <div
          className={`page ${prepared.bodyClass}`}
          style={{zoom, width: '100%', minHeight: '100%'}}
          dangerouslySetInnerHTML={{__html: prepared.html}}
        />
      </div>
    </div>
  );
};

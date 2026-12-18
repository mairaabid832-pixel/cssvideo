import {W3_BASE} from './w3base';
import {W3_V6} from './w3v6';

type Block = {pre: string; body: string | null};

const splitTop = (input: string): Block[] => {
  const css = input.replace(/\/\*[\s\S]*?\*\//g, '');
  const out: Block[] = [];
  let i = 0;
  while (i < css.length) {
    let j = i;
    while (j < css.length && css[j] !== '{' && css[j] !== ';') j++;
    if (j >= css.length) break;
    if (css[j] === ';') {
      out.push({pre: css.slice(i, j).trim(), body: null});
      i = j + 1;
      continue;
    }
    let depth = 1;
    let k = j + 1;
    while (k < css.length && depth > 0) {
      if (css[k] === '{') depth++;
      else if (css[k] === '}') depth--;
      k++;
    }
    out.push({pre: css.slice(i, j).trim(), body: css.slice(j + 1, k - 1)});
    i = k;
  }
  return out;
};

const mediaOk = (cond: string, vw: number) => {
  if (/print|prefers|orientation|hover:|pointer|resolution|forced/.test(cond)) return false;
  const max = /max-width:\s*(\d+)px/.exec(cond);
  const min = /min-width:\s*(\d+)px/.exec(cond);
  if (!max && !min) return /^\s*(screen|all)?\s*$/.test(cond);
  return (!max || vw <= +max[1]) && (!min || vw >= +min[1]);
};

const scopeOne = (raw: string): string[] => {
  const t = raw.trim();
  if (!t) return [];
  const root = /^(html|body|:root)(?![\w-])/.exec(t);
  if (root) return ['.page' + t.slice(root[0].length)];
  const out = [`.page ${t}`];
  if (/^[.#[]/.test(t)) out.push(`.page${t}`); // the element that carries the body classes
  return out;
};

const cache = new Map<string, string>();

/** Scope W3.CSS (or lesson CSS) to the preview, evaluate @media against the emulated viewport, make :hover scriptable. */
export const compile = (css: string, vw: number): string => {
  const key = vw + '|' + css.length + '|' + css.slice(0, 40) + css.slice(-40);
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  const run = (src: string): string =>
    splitTop(src)
      .map(({pre, body}) => {
        if (body === null) return '';
        if (pre.startsWith('@media')) return mediaOk(pre.slice(6), vw) ? run(body) : '';
        if (/^@(-webkit-)?keyframes/.test(pre)) return /webkit/.test(pre) ? '' : `${pre}{${body}}`;
        if (pre.startsWith('@')) return '';
        const sels = pre.split(',').flatMap((s) => {
          const scoped = scopeOne(s);
          const hover = scoped.filter((x) => x.includes(':hover')).map((x) => x.replace(/:hover/g, '[data-hover]'));
          return [...scoped, ...hover];
        });
        return sels.length ? `${sels.join(',')}{${body}}` : '';
      })
      .join('\n');
  const out = run(css);
  cache.set(key, out);
  return out;
};

export const W3_ALL = W3_BASE + '\n' + W3_V6;

import React from 'react';
import {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';

/** Holds rendering until the three film fonts are ready, so no frame ever shows a fallback face. */
export const FontGate: React.FC = () => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all([
      document.fonts.load('800 40px "Bricolage Grotesque Variable"'),
      document.fonts.load('400 20px "Inter Variable"'),
      document.fonts.load('400 20px "JetBrains Mono"'),
      document.fonts.load('700 20px "JetBrains Mono"'),
    ])
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
  return null;
};

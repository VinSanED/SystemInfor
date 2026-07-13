import { createStitches } from '@stitches/react';

export const {
  styled,
  globalCss,
  keyframes,
  getCssText,
  theme,
} = createStitches({
  theme: {
    colors: {
      bg: '#020403',
      bgSoft: '#050b0c',
      panel: 'rgba(2, 14, 11, 0.82)',
      panelStrong: 'rgba(3, 26, 18, 0.94)',
      line: 'rgba(115, 255, 147, 0.28)',
      lineStrong: 'rgba(128, 255, 135, 0.72)',
      lime: '#8cff81',
      limeHot: '#c5ff6a',
      cyan: '#6df9ff',
      amber: '#ffd166',
      magenta: '#ff5bc8',
      muted: '#88a99b',
      text: '#eaffea',
      danger: '#ff5e7a',
    },
    fonts: {
      body: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      mono: '"SFMono-Regular", Consolas, "Liberation Mono", monospace',
    },
    radii: {
      panel: '8px',
      control: '6px',
      pill: '999px',
    },
    shadows: {
      panel: '0 22px 70px rgba(0, 0, 0, 0.26), inset 0 0 0 1px rgba(255, 255, 255, 0.025)',
      glow: '0 0 34px rgba(91, 255, 124, 0.12), inset 0 0 0 1px rgba(160, 255, 160, 0.05)',
    },
  },
  media: {
    desktop: '(max-width: 1120px)',
    mobile: '(max-width: 760px)',
  },
});

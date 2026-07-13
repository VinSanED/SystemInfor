import { globalCss } from './stitches';

export const globalStyles = globalCss({
  '*': {
    boxSizing: 'border-box',
    margin: 0,
    padding: 0,
    textDecoration: 'none',
  },

  html: {
    fontSize: '62.5%',
    background: '$bg',
  },

  body: {
    minHeight: '100vh',
    color: '$text',
    background: '$bg',
    fontFamily: '$body',
    WebkitFontSmoothing: 'antialiased',
    textRendering: 'optimizeLegibility',
  },

  'button, input, select': {
    font: 'inherit',
  },

  button: {
    cursor: 'pointer',
  },

  img: {
    display: 'block',
    maxWidth: '100%',
  },
});

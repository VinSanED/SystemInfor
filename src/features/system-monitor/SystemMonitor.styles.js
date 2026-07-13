import { keyframes, styled } from '@/shared/styles/stitches';

const matrixRain = keyframes({
  from: { transform: 'translate3d(0, -20%, 0)' },
  to: { transform: 'translate3d(0, 125vh, 0)' },
});

export const Dashboard = styled('main', {
  minHeight: '100vh',
  position: 'relative',
  isolation: 'isolate',
  overflow: 'hidden',
  padding: 24,
  color: '$text',
  background:
    'linear-gradient(rgba(77, 255, 118, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(77, 255, 118, 0.04) 1px, transparent 1px), linear-gradient(160deg, rgba(109, 249, 255, 0.08), transparent 36%), linear-gradient(140deg, #030805 0%, #050b0c 48%, #010302 100%)',
  backgroundSize: '28px 28px, 28px 28px, auto, auto',
  fontFamily: '$body',

  '&::before': {
    content: '""',
    position: 'fixed',
    inset: 0,
    zIndex: -1,
    pointerEvents: 'none',
    background:
      'repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 0, rgba(255, 255, 255, 0.035) 1px, transparent 1px, transparent 5px)',
    mixBlendMode: 'screen',
    opacity: 0.35,
  },

  '@mobile': {
    padding: 12,
  },
});

export const MatrixLayer = styled('div', {
  position: 'fixed',
  inset: '-120px 0 0',
  zIndex: -1,
  pointerEvents: 'none',
  opacity: 0.42,
  overflow: 'hidden',

  span: {
    position: 'absolute',
    top: -120,
    left: 'var(--left)',
    width: 180,
    color: 'rgba(136, 255, 127, 0.34)',
    fontFamily: '$mono',
    fontSize: '1.1rem',
    lineHeight: 1.7,
    writingMode: 'vertical-rl',
    textShadow: '0 0 14px rgba(140, 255, 129, 0.58)',
    animation: `${matrixRain} 18s linear infinite`,
    animationDelay: 'var(--delay)',
  },
});

export const Shell = styled('div', {
  maxWidth: 1440,
  marginInline: 'auto',
});

export const Hero = styled('header', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 20,
  marginBottom: 18,
  border: '1px solid $line',
  borderRadius: '$panel',
  padding: 16,
  background: 'linear-gradient(120deg, rgba(2, 22, 15, 0.96), rgba(3, 10, 12, 0.9))',
  boxShadow: '$glow',

  '@mobile': {
    alignItems: 'stretch',
    flexDirection: 'column',
  },
});

export const Identity = styled('div', {
  display: 'flex',
  alignItems: 'center',
  minWidth: 0,
  gap: 16,

  '@mobile': {
    alignItems: 'stretch',
    flexDirection: 'column',
    gap: 12,
  },
});

export const LogoShell = styled('div', {
  display: 'grid',
  placeItems: 'center',
  flex: '0 0 auto',
  width: 82,
  height: 82,
  border: '1px solid rgba(109, 249, 255, 0.42)',
  borderRadius: '$panel',
  background: 'rgba(0, 0, 0, 0.44)',
  boxShadow: 'inset 0 0 22px rgba(109, 249, 255, 0.13)',
});

export const Kicker = styled('span', {
  display: 'block',
  color: '$cyan',
  fontFamily: '$mono',
  fontSize: '1.1rem',
  textTransform: 'uppercase',
});

export const Title = styled('h1', {
  marginTop: 4,
  color: '$limeHot',
  fontSize: '4.6rem',
  lineHeight: 0.95,
  textShadow: '0 0 24px rgba(140, 255, 129, 0.36)',

  '@mobile': {
    fontSize: '3.2rem',
  },
});

export const Subtitle = styled('p', {
  maxWidth: 820,
  marginTop: 10,
  color: '$muted',
  fontSize: '1.4rem',
  lineHeight: 1.5,
  overflowWrap: 'anywhere',
});

export const CommandBar = styled('div', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: 10,
  flexWrap: 'wrap',

  '@mobile': {
    alignItems: 'stretch',
    flexDirection: 'column',
  },
});

export const ControlButton = styled('button', {
  minHeight: 40,
  border: '1px solid rgba(140, 255, 129, 0.52)',
  borderRadius: '$control',
  padding: '0 14px',
  color: '$text',
  background: 'rgba(0, 12, 8, 0.86)',
  boxShadow: 'inset 0 0 14px rgba(140, 255, 129, 0.08)',

  '&:hover': {
    borderColor: '$cyan',
    boxShadow: '0 0 18px rgba(109, 249, 255, 0.16), inset 0 0 14px rgba(109, 249, 255, 0.08)',
  },

  '@mobile': {
    width: '100%',
  },
});

export const StatusPill = styled('span', {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 40,
  border: '1px solid rgba(140, 255, 129, 0.72)',
  borderRadius: '$pill',
  padding: '0 14px',
  color: '#061107',
  background: '$lime',
  fontFamily: '$mono',
  fontSize: '1.2rem',
  fontWeight: 800,

  variants: {
    tone: {
      live: {},
      sample: {
        borderColor: 'rgba(255, 209, 102, 0.82)',
        background: '$amber',
      },
    },
  },

  '@mobile': {
    justifyContent: 'center',
    width: '100%',
  },
});

export const ErrorLine = styled('p', {
  marginBottom: 14,
  border: '1px solid rgba(255, 94, 122, 0.42)',
  borderRadius: '$panel',
  padding: '10px 12px',
  color: '#ffd8df',
  background: 'rgba(50, 0, 12, 0.62)',
  fontFamily: '$mono',
  fontSize: '1.2rem',
});

export const MetricGrid = styled('section', {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: 12,
  marginBottom: 12,

  '@desktop': {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  },

  '@mobile': {
    gridTemplateColumns: '1fr',
  },
});

export const MetricCardFrame = styled('article', {
  position: 'relative',
  overflow: 'hidden',
  minHeight: 126,
  border: '1px solid $line',
  borderRadius: '$panel',
  padding: 16,
  background: '$panel',
  boxShadow: '$panel',

  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    background: 'linear-gradient(135deg, rgba(140, 255, 129, 0.14), transparent 38%)',
    opacity: 0.55,
  },

  span: {
    display: 'block',
    color: '$cyan',
    fontFamily: '$mono',
    fontSize: '1.1rem',
    textTransform: 'uppercase',
  },

  strong: {
    display: 'block',
    marginTop: 14,
    color: '$lime',
    fontSize: '3.2rem',
    lineHeight: 1,
  },

  small: {
    display: 'block',
    marginTop: 10,
    color: '$muted',
    fontSize: '1.25rem',
    lineHeight: 1.35,
    overflowWrap: 'anywhere',
  },

  variants: {
    tone: {
      green: {},
      cyan: { strong: { color: '$cyan' } },
      amber: { strong: { color: '$amber' } },
      magenta: { strong: { color: '$magenta' } },
    },
  },
});

export const MainGrid = styled('section', {
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.25fr) minmax(300px, 0.75fr)',
  gap: 12,
  marginBottom: 12,

  '@desktop': {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  },

  '@mobile': {
    gridTemplateColumns: '1fr',
  },
});

export const Panel = styled('section', {
  position: 'relative',
  overflow: 'hidden',
  minHeight: 260,
  border: '1px solid $line',
  borderRadius: '$panel',
  padding: 16,
  background: '$panel',
  boxShadow: '$panel',

  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    background: 'linear-gradient(135deg, rgba(140, 255, 129, 0.14), transparent 38%)',
    opacity: 0.55,
  },

  variants: {
    span: {
      cpu: {
        gridRow: 'span 2',
        '@desktop': { gridColumn: '1 / -1' },
      },
      full: {
        gridColumn: '1 / -1',
      },
    },
  },
});

export const PanelHeader = styled('div', {
  position: 'relative',
  zIndex: 1,
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: 16,
  marginBottom: 14,

  span: {
    display: 'block',
    color: '$cyan',
    fontFamily: '$mono',
    fontSize: '1.1rem',
    textTransform: 'uppercase',
  },

  h2: {
    marginTop: 4,
    color: '$text',
    fontSize: '2.2rem',
    lineHeight: 1.1,
  },

  strong: {
    color: '$limeHot',
    fontFamily: '$mono',
    fontSize: '1.5rem',
    whiteSpace: 'nowrap',
  },

  '@mobile': {
    alignItems: 'stretch',
    flexDirection: 'column',
  },
});

export const CpuContent = styled('div', {
  position: 'relative',
  zIndex: 1,
  display: 'grid',
  gridTemplateColumns: '280px minmax(0, 1fr)',
  gap: 16,
  minHeight: 286,

  '@desktop': {
    gridTemplateColumns: '240px minmax(0, 1fr)',
  },

  '@mobile': {
    gridTemplateColumns: '1fr',
  },
});

export const GaugePanel = styled('section', {
  display: 'grid',
  alignContent: 'center',
  justifyItems: 'center',
  minHeight: 286,
  border: '1px solid rgba(109, 249, 255, 0.22)',
  borderRadius: '$panel',
  background: 'rgba(0, 0, 0, 0.22)',

  p: {
    marginTop: 14,
    color: '$muted',
    fontSize: '1.25rem',
  },

  '@mobile': {
    minHeight: 240,
  },
});

export const RadialGaugeFrame = styled('div', {
  display: 'grid',
  placeItems: 'center',
  width: 208,
  height: 208,
  borderRadius: '50%',
  background:
    'radial-gradient(circle at center, #06100a 0 56%, transparent 57%), conic-gradient($lime var(--value), rgba(109, 249, 255, 0.13) 0)',
  boxShadow: '0 0 34px rgba(140, 255, 129, 0.16), inset 0 0 30px rgba(0, 0, 0, 0.62)',

  div: {
    display: 'grid',
    placeItems: 'center',
    width: 138,
    height: 138,
    border: '1px solid rgba(140, 255, 129, 0.32)',
    borderRadius: '50%',
    background: 'rgba(0, 0, 0, 0.62)',
  },

  strong: {
    color: '$limeHot',
    fontFamily: '$mono',
    fontSize: '2.8rem',
  },

  span: {
    color: '$muted',
    fontSize: '1.2rem',
    textTransform: 'uppercase',
  },

  '@desktop': {
    width: 190,
    height: 190,
  },
});

export const HistoryPanel = styled('div', {
  minWidth: 0,
  border: '1px solid rgba(140, 255, 129, 0.18)',
  borderRadius: '$panel',
  padding: 14,
  background: 'rgba(0, 0, 0, 0.2)',
});

export const CompactHeader = styled('div', {
  position: 'relative',
  zIndex: 1,
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: 16,
  marginBottom: 14,

  span: {
    display: 'block',
    color: '$cyan',
    fontFamily: '$mono',
    fontSize: '1.1rem',
    textTransform: 'uppercase',
  },

  strong: {
    color: '$limeHot',
    fontFamily: '$mono',
    fontSize: '1.5rem',
    whiteSpace: 'nowrap',
  },
});

export const SparkBarsFrame = styled('div', {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(5px, 1fr))',
  alignItems: 'end',
  gap: 5,
  height: 224,
  paddingTop: 8,

  span: {
    display: 'block',
    minHeight: 8,
    height: 'var(--height)',
    border: '1px solid rgba(140, 255, 129, 0.28)',
    borderRadius: '4px 4px 1px 1px',
    background: 'linear-gradient(to top, rgba(83, 255, 114, 0.18), rgba(140, 255, 129, 0.95))',
    boxShadow: '0 0 12px rgba(140, 255, 129, 0.18)',
  },

  '@mobile': {
    height: 170,
  },
});

export const MeterRowFrame = styled('div', {
  position: 'relative',
  zIndex: 1,
  display: 'grid',
  gap: 8,
  marginTop: 16,

  div: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
    color: '$muted',
    fontSize: '1.35rem',
  },

  strong: {
    color: '$text',
    fontFamily: '$mono',
  },

  i: {
    display: 'block',
    overflow: 'hidden',
    height: 12,
    border: '1px solid rgba(140, 255, 129, 0.26)',
    borderRadius: '$pill',
    background: 'rgba(0, 0, 0, 0.38)',
  },

  b: {
    display: 'block',
    width: 'var(--width)',
    height: '100%',
    borderRadius: 'inherit',
    background: 'linear-gradient(90deg, $lime, $cyan)',
    boxShadow: '0 0 16px rgba(109, 249, 255, 0.2)',
  },
});

export const SpecList = styled('dl', {
  position: 'relative',
  zIndex: 1,
  display: 'grid',
  gap: 10,
  marginTop: 8,

  div: {
    display: 'grid',
    gridTemplateColumns: '88px minmax(0, 1fr)',
    gap: 12,
    borderBottom: '1px solid rgba(140, 255, 129, 0.12)',
    paddingBottom: 10,
  },

  dt: {
    color: '$cyan',
    fontFamily: '$mono',
    fontSize: '1.2rem',
  },

  dd: {
    minWidth: 0,
    color: '$text',
    fontSize: '1.35rem',
    overflowWrap: 'anywhere',
  },
});

export const CoreGrid = styled('div', {
  position: 'relative',
  zIndex: 1,
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
  gap: 10,
});

export const CoreCell = styled('div', {
  border: '1px solid rgba(140, 255, 129, 0.18)',
  borderRadius: '$panel',
  padding: 12,
  background: 'rgba(0, 0, 0, 0.26)',

  div: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 10,
  },

  span: {
    color: '$muted',
    fontFamily: '$mono',
    fontSize: '1.15rem',
  },

  strong: {
    color: '$lime',
    fontSize: '1.25rem',
  },

  i: {
    display: 'block',
    overflow: 'hidden',
    height: 12,
    border: '1px solid rgba(140, 255, 129, 0.26)',
    borderRadius: '$pill',
    background: 'rgba(0, 0, 0, 0.38)',

    '&::before': {
      content: '""',
      display: 'block',
      width: 'var(--width)',
      height: '100%',
      borderRadius: 'inherit',
      background: 'linear-gradient(90deg, $lime, $cyan)',
      boxShadow: '0 0 16px rgba(109, 249, 255, 0.2)',
    },
  },
});

export const ProcessTools = styled('div', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: 10,
  flexWrap: 'wrap',

  input: {
    width: 280,
    minHeight: 40,
    border: '1px solid rgba(140, 255, 129, 0.52)',
    borderRadius: '$control',
    padding: '0 14px',
    color: '$text',
    background: 'rgba(0, 12, 8, 0.86)',
    boxShadow: 'inset 0 0 14px rgba(140, 255, 129, 0.08)',

    '&:focus': {
      borderColor: '$cyan',
      outline: 'none',
      boxShadow: '0 0 18px rgba(109, 249, 255, 0.16), inset 0 0 14px rgba(109, 249, 255, 0.08)',
    },
  },

  select: {
    width: 104,
    minHeight: 40,
    border: '1px solid rgba(140, 255, 129, 0.52)',
    borderRadius: '$control',
    padding: '0 14px',
    color: '$text',
    background: 'rgba(0, 12, 8, 0.86)',

    '&:focus': {
      borderColor: '$cyan',
      outline: 'none',
    },
  },

  '@mobile': {
    alignItems: 'stretch',
    flexDirection: 'column',

    input: { width: '100%' },
    select: { width: '100%' },
  },
});

export const TableWrap = styled('div', {
  position: 'relative',
  zIndex: 1,
  overflow: 'auto',
  maxHeight: 560,
  border: '1px solid rgba(140, 255, 129, 0.18)',
  borderRadius: '$panel',
});

export const ProcessTableFrame = styled('table', {
  width: '100%',
  minWidth: 760,
  borderCollapse: 'collapse',
  fontSize: '1.3rem',

  th: {
    position: 'sticky',
    top: 0,
    zIndex: 2,
    borderBottom: '1px solid rgba(140, 255, 129, 0.12)',
    padding: '11px 12px',
    color: '$cyan',
    background: 'rgba(3, 18, 13, 0.98)',
    fontFamily: '$mono',
    fontSize: '1.15rem',
    textAlign: 'left',
    textTransform: 'uppercase',
  },

  td: {
    maxWidth: 340,
    borderBottom: '1px solid rgba(140, 255, 129, 0.12)',
    padding: '11px 12px',
    color: '#cdebd7',
    overflow: 'hidden',
    textAlign: 'left',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },

  'tbody tr:hover': {
    background: 'rgba(140, 255, 129, 0.07)',
  },
});

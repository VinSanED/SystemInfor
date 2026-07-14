import { styled } from '@/shared/styles/stitches';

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

export const ChartSurface = styled('section', {
  position: 'relative',
  zIndex: 1,
  minWidth: 0,
  border: '1px solid rgba(109, 249, 255, 0.22)',
  borderRadius: '$panel',
  padding: 14,
  background: 'rgba(0, 0, 0, 0.22)',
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

export const GaugeSurface = styled(ChartSurface, {
  display: 'grid',
  alignContent: 'center',
  justifyItems: 'center',
  minHeight: 286,

  '@mobile': {
    minHeight: 240,
  },
});

export const Svg = styled('svg', {
  display: 'block',
  width: '100%',
  overflow: 'visible',
  fontFamily: '$mono',
});

export const WidgetCaption = styled('p', {
  marginTop: 12,
  color: '$muted',
  fontSize: '1.25rem',
  lineHeight: 1.35,
  textAlign: 'center',
});

export const Legend = styled('div', {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
  gap: 8,
  marginTop: 12,
});

export const LegendItem = styled('div', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 10,
  minWidth: 0,
  border: '1px solid rgba(140, 255, 129, 0.14)',
  borderRadius: '$control',
  padding: '8px 10px',
  color: '$muted',
  background: 'rgba(0, 0, 0, 0.2)',
  fontSize: '1.15rem',

  span: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    minWidth: 0,
  },

  i: {
    display: 'block',
    flex: '0 0 auto',
    width: 9,
    height: 9,
    borderRadius: 2,
    background: 'var(--swatch)',
    boxShadow: '0 0 12px var(--swatch)',
  },

  strong: {
    color: '$text',
    fontFamily: '$mono',
    whiteSpace: 'nowrap',
  },
});

export const ProcessVizGrid = styled('div', {
  position: 'relative',
  zIndex: 1,
  display: 'grid',
  gridTemplateColumns: 'minmax(280px, 0.8fr) minmax(0, 1.2fr)',
  gap: 12,

  '@desktop': {
    gridTemplateColumns: '1fr',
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
  overflow: 'auto',
  maxHeight: 560,
  border: '1px solid rgba(140, 255, 129, 0.18)',
  borderRadius: '$panel',
});

export const ProcessTableFrame = styled('table', {
  width: '100%',
  minWidth: 720,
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

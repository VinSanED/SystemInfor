import { useMemo } from 'react';
import * as d3 from 'd3';

import { clampPercent, formatPercent } from '../utils/formatters';
import { GaugeSurface, Svg, WidgetCaption } from './Widget.styles';

const WIDTH = 220;
const HEIGHT = 180;
const CENTER_X = 110;
const CENTER_Y = 118;
const START_ANGLE = -Math.PI * 0.72;
const END_ANGLE = Math.PI * 0.72;

export default function CpuGauge({ label = 'Carga', value, caption }) {
  const percent = clampPercent(value);

  const model = useMemo(() => {
    const angle = d3.scaleLinear()
      .domain([0, 100])
      .range([START_ANGLE, END_ANGLE])
      .clamp(true);

    const color = d3.scaleLinear()
      .domain([0, 55, 80, 100])
      .range(['#8cff81', '#c5ff6a', '#ffd166', '#ff5e7a'])
      .clamp(true);

    const arc = d3.arc()
      .innerRadius(70)
      .outerRadius(88)
      .cornerRadius(10);

    const bandArc = d3.arc()
      .innerRadius(92)
      .outerRadius(98)
      .cornerRadius(8);

    const bands = [
      { start: 0, end: 55, fill: '#8cff81' },
      { start: 55, end: 80, fill: '#c5ff6a' },
      { start: 80, end: 100, fill: '#ff5e7a' },
    ].map((band) => ({
      ...band,
      path: bandArc({
        startAngle: angle(band.start),
        endAngle: angle(band.end),
      }),
    }));

    const ticks = d3.range(0, 101, 25).map((tick) => {
      const tickAngle = angle(tick);
      const inner = 56;
      const outer = tick % 50 === 0 ? 66 : 62;
      const labelRadius = 42;

      return {
        value: tick,
        x1: CENTER_X + Math.sin(tickAngle) * inner,
        y1: CENTER_Y - Math.cos(tickAngle) * inner,
        x2: CENTER_X + Math.sin(tickAngle) * outer,
        y2: CENTER_Y - Math.cos(tickAngle) * outer,
        lx: CENTER_X + Math.sin(tickAngle) * labelRadius,
        ly: CENTER_Y - Math.cos(tickAngle) * labelRadius,
      };
    });

    const currentAngle = angle(percent);
    const needleRadius = 72;

    return {
      valueColor: color(percent),
      backgroundPath: arc({ startAngle: START_ANGLE, endAngle: END_ANGLE }),
      valuePath: arc({ startAngle: START_ANGLE, endAngle: currentAngle }),
      bands,
      ticks,
      needle: {
        x: CENTER_X + Math.sin(currentAngle) * needleRadius,
        y: CENTER_Y - Math.cos(currentAngle) * needleRadius,
      },
    };
  }, [percent]);

  return (
    <GaugeSurface>
      <Svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`${label}: ${formatPercent(percent)}`}>
        <defs>
          <filter id="cpuGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g transform={`translate(${CENTER_X}, ${CENTER_Y})`}>
          <path d={model.backgroundPath} fill="rgba(109, 249, 255, 0.1)" />
          <path d={model.valuePath} fill={model.valueColor} filter="url(#cpuGlow)" />
        </g>

        {model.bands.map((band) => (
          <path
            key={`${band.start}-${band.end}`}
            d={band.path}
            transform={`translate(${CENTER_X}, ${CENTER_Y})`}
            fill={band.fill}
            opacity="0.55"
          />
        ))}

        {model.ticks.map((tick) => (
          <g key={tick.value}>
            <line
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke="rgba(234, 255, 234, 0.55)"
              strokeWidth="1"
            />
            <text
              x={tick.lx}
              y={tick.ly + 4}
              fill="rgba(234, 255, 234, 0.62)"
              fontSize="8"
              textAnchor="middle"
            >
              {tick.value}
            </text>
          </g>
        ))}

        <line
          x1={CENTER_X}
          y1={CENTER_Y}
          x2={model.needle.x}
          y2={model.needle.y}
          stroke="#eaffea"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx={CENTER_X} cy={CENTER_Y} r="6" fill="#06100a" stroke="#6df9ff" strokeWidth="1.5" />
        <text x={CENTER_X} y="128" fill={model.valueColor} fontSize="26" fontWeight="700" textAnchor="middle">
          {formatPercent(percent)}
        </text>
        <text x={CENTER_X} y="148" fill="#88a99b" fontSize="10" textAnchor="middle">
          {label}
        </text>
      </Svg>
      {caption ? <WidgetCaption>{caption}</WidgetCaption> : null}
    </GaugeSurface>
  );
}

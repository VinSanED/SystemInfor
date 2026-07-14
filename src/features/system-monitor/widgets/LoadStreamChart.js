import { useMemo } from 'react';
import * as d3 from 'd3';

import { clampPercent, formatPercent } from '../utils/formatters';
import { ChartSurface, CompactHeader, Svg } from './Widget.styles';

const WIDTH = 520;
const HEIGHT = 252;
const MARGIN = { top: 18, right: 18, bottom: 26, left: 34 };

function normalize(values) {
  const clean = values
    .map((value, index) => ({ index, value: clampPercent(value) }))
    .filter((point) => Number.isFinite(point.value));

  if (clean.length > 1) return clean;
  const current = clean[0]?.value || 0;
  return d3.range(8).map((index) => ({ index, value: current }));
}

export default function LoadStreamChart({ values, average }) {
  const chart = useMemo(() => {
    const data = normalize(Array.isArray(values) ? values : []);
    const innerWidth = WIDTH - MARGIN.left - MARGIN.right;
    const innerHeight = HEIGHT - MARGIN.top - MARGIN.bottom;
    const yMax = Math.max(100, d3.max(data, (point) => point.value) || 100);

    const x = d3.scaleLinear()
      .domain(d3.extent(data, (point) => point.index))
      .range([0, innerWidth]);

    const y = d3.scaleLinear()
      .domain([0, yMax])
      .nice()
      .range([innerHeight, 0]);

    const line = d3.line()
      .x((point) => x(point.index))
      .y((point) => y(point.value))
      .curve(d3.curveCatmullRom.alpha(0.5));

    const area = d3.area()
      .x((point) => x(point.index))
      .y0(innerHeight)
      .y1((point) => y(point.value))
      .curve(d3.curveCatmullRom.alpha(0.5));

    const mean = d3.mean(data, (point) => point.value) || 0;
    const deviation = d3.deviation(data, (point) => point.value) || 0;
    const yTicks = y.ticks(4);
    const latest = data[data.length - 1];

    return {
      data,
      innerWidth,
      innerHeight,
      linePath: line(data),
      areaPath: area(data),
      mean,
      deviation,
      meanY: y(mean),
      yTicks,
      x,
      y,
      latest: {
        x: x(latest.index),
        y: y(latest.value),
        value: latest.value,
      },
    };
  }, [values]);

  const averageLabel = Number.isFinite(Number(average)) ? Number(average).toFixed(2) : '--';

  return (
    <ChartSurface>
      <CompactHeader>
        <span>Load stream</span>
        <strong>{averageLabel}</strong>
      </CompactHeader>

      <Svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label="Historico temporal de carga da CPU">
        <defs>
          <linearGradient id="loadArea" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#8cff81" stopOpacity="0.72" />
            <stop offset="70%" stopColor="#6df9ff" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#6df9ff" stopOpacity="0" />
          </linearGradient>
          <filter id="loadGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g transform={`translate(${MARGIN.left}, ${MARGIN.top})`}>
          <rect width={chart.innerWidth} height={chart.innerHeight} fill="rgba(0, 0, 0, 0.14)" rx="6" />

          {chart.yTicks.map((tick) => (
            <g key={tick} transform={`translate(0, ${chart.y(tick)})`}>
              <line x2={chart.innerWidth} stroke="rgba(109, 249, 255, 0.12)" />
              <text x="-10" y="4" fill="rgba(234, 255, 234, 0.52)" fontSize="9" textAnchor="end">
                {tick}
              </text>
            </g>
          ))}

          <rect
            x="0"
            y={chart.y(100)}
            width={chart.innerWidth}
            height={chart.innerHeight - chart.y(100)}
            fill="rgba(255, 94, 122, 0.08)"
          />

          <path d={chart.areaPath} fill="url(#loadArea)" />
          <path d={chart.linePath} fill="none" stroke="#8cff81" strokeWidth="2.2" filter="url(#loadGlow)" />

          <line
            x1="0"
            x2={chart.innerWidth}
            y1={chart.meanY}
            y2={chart.meanY}
            stroke="#ffd166"
            strokeDasharray="5 5"
            strokeWidth="1"
            opacity="0.8"
          />

          {chart.data.map((point) => (
            <circle
              key={point.index}
              cx={chart.x(point.index)}
              cy={chart.y(point.value)}
              r="2.2"
              fill={point.value > chart.mean + chart.deviation ? '#ffd166' : '#6df9ff'}
              opacity="0.72"
            />
          ))}

          <circle cx={chart.latest.x} cy={chart.latest.y} r="5" fill="#020403" stroke="#c5ff6a" strokeWidth="2" />
          <text x={chart.latest.x - 8} y={Math.max(14, chart.latest.y - 12)} fill="#c5ff6a" fontSize="10" textAnchor="end">
            {formatPercent(chart.latest.value)}
          </text>
        </g>
      </Svg>
    </ChartSurface>
  );
}

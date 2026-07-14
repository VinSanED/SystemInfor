import { useMemo } from 'react';
import * as d3 from 'd3';

import { bytesToGib, clampPercent, formatPercent } from '../utils/formatters';
import { ChartSurface, Legend, LegendItem, Svg } from './Widget.styles';

const WIDTH = 280;
const HEIGHT = 234;
const CENTER_X = 140;
const CENTER_Y = 104;

function ringSegments(values, innerRadius, outerRadius) {
  const pie = d3.pie()
    .value((segment) => Math.max(0, segment.value))
    .sort(null)
    .padAngle(0.018);

  const arc = d3.arc()
    .innerRadius(innerRadius)
    .outerRadius(outerRadius)
    .cornerRadius(7);

  return pie(values).map((segment) => ({
    ...segment.data,
    path: arc(segment),
  }));
}

export default function MemoryDonutChart({
  total,
  used,
  active,
  free,
  swapUsed,
  swapTotal,
}) {
  const model = useMemo(() => {
    const ramTotal = Number(total) || 0;
    const ramUsed = Number(used) || 0;
    const ramFree = Number(free) || Math.max(0, ramTotal - ramUsed);
    const ramActive = Number(active) || 0;
    const swapTotalValue = Number(swapTotal) || 0;
    const swapUsedValue = Number(swapUsed) || 0;

    const outer = ringSegments([
      { label: 'Usada', value: ramUsed, color: '#8cff81' },
      { label: 'Livre', value: Math.max(0, ramFree), color: 'rgba(109, 249, 255, 0.22)' },
    ], 70, 88);

    const middle = ringSegments([
      { label: 'Ativa', value: ramActive, color: '#6df9ff' },
      { label: 'Reserva', value: Math.max(0, ramTotal - ramActive), color: 'rgba(255, 255, 255, 0.09)' },
    ], 48, 64);

    const inner = swapTotalValue > 0
      ? ringSegments([
        { label: 'Swap usada', value: swapUsedValue, color: '#ff5bc8' },
        { label: 'Swap livre', value: Math.max(0, swapTotalValue - swapUsedValue), color: 'rgba(255, 91, 200, 0.16)' },
      ], 30, 42)
      : [];

    return {
      outer,
      middle,
      inner,
      ramPercent: ramTotal > 0 ? clampPercent((ramUsed / ramTotal) * 100) : 0,
      activePercent: ramTotal > 0 ? clampPercent((ramActive / ramTotal) * 100) : 0,
      swapPercent: swapTotalValue > 0 ? clampPercent((swapUsedValue / swapTotalValue) * 100) : 0,
      legend: [
        { label: 'RAM', value: `${formatPercent(ramTotal > 0 ? (ramUsed / ramTotal) * 100 : 0)} · ${bytesToGib(ramUsed)}`, color: '#8cff81' },
        { label: 'Ativa', value: `${formatPercent(ramTotal > 0 ? (ramActive / ramTotal) * 100 : 0)} · ${bytesToGib(ramActive)}`, color: '#6df9ff' },
        { label: 'Livre', value: bytesToGib(ramFree), color: 'rgba(109, 249, 255, 0.75)' },
        { label: 'Swap', value: swapTotalValue > 0 ? `${formatPercent((swapUsedValue / swapTotalValue) * 100)} · ${bytesToGib(swapUsedValue)}` : 'indisponivel', color: '#ff5bc8' },
      ],
    };
  }, [active, free, swapTotal, swapUsed, total, used]);

  return (
    <ChartSurface>
      <Svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label="Composicao de memoria RAM e swap">
        <defs>
          <filter id="memoryGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g transform={`translate(${CENTER_X}, ${CENTER_Y})`}>
          {[...model.outer, ...model.middle, ...model.inner].map((segment, index) => (
            <path
              key={`${segment.label}-${index}`}
              d={segment.path}
              fill={segment.color}
              filter={index === 0 ? 'url(#memoryGlow)' : undefined}
            />
          ))}

          <circle r="24" fill="rgba(0, 0, 0, 0.58)" stroke="rgba(140, 255, 129, 0.24)" />
          <text y="-3" fill="#c5ff6a" fontSize="20" fontWeight="700" textAnchor="middle">
            {formatPercent(model.ramPercent)}
          </text>
          <text y="13" fill="#88a99b" fontSize="8.5" textAnchor="middle">
            RAM
          </text>
        </g>

        <text x="22" y="214" fill="#88a99b" fontSize="9">
          ativa {formatPercent(model.activePercent)} / swap {formatPercent(model.swapPercent)}
        </text>
      </Svg>

      <Legend>
        {model.legend.map((item) => (
          <LegendItem key={item.label} style={{ '--swatch': item.color }}>
            <span><i />{item.label}</span>
            <strong>{item.value}</strong>
          </LegendItem>
        ))}
      </Legend>
    </ChartSurface>
  );
}

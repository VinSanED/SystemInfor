import { useMemo } from 'react';
import * as d3 from 'd3';

import { formatPercent } from '../utils/formatters';
import { ChartSurface, CompactHeader, Svg } from './Widget.styles';

const WIDTH = 520;
const HEIGHT = 360;

function processWeight(process) {
  const cpu = Number(process.cpu || 0);
  const mem = Number(process.mem || 0);
  return Math.max(0.18, cpu * 2 + mem);
}

export default function ProcessTreemap({ processes }) {
  const chart = useMemo(() => {
    const items = (Array.isArray(processes) ? processes : [])
      .slice(0, 32)
      .map((process) => ({
        name: process.name || process.command || `pid-${process.pid}`,
        pid: process.pid,
        cpu: Number(process.cpu || 0),
        mem: Number(process.mem || 0),
        state: process.state || '-',
        value: processWeight(process),
      }));

    const root = d3.hierarchy({ name: 'processes', children: items })
      .sum((node) => node.value)
      .sort((a, b) => b.value - a.value);

    d3.treemap()
      .size([WIDTH, HEIGHT])
      .paddingOuter(2)
      .paddingInner(3)
      .round(true)
      .tile(d3.treemapSquarify.ratio(1.35))(root);

    const maxCpu = Math.max(1, d3.max(items, (item) => item.cpu) || 1);
    const color = d3.scaleSequential()
      .domain([0, maxCpu])
      .interpolator(d3.interpolateRgbBasis(['#0b2314', '#8cff81', '#ffd166', '#ff5e7a']));

    return {
      nodes: root.leaves().map((leaf) => ({
        ...leaf.data,
        x: leaf.x0,
        y: leaf.y0,
        width: leaf.x1 - leaf.x0,
        height: leaf.y1 - leaf.y0,
        fill: color(leaf.data.cpu),
      })),
    };
  }, [processes]);

  return (
    <ChartSurface>
      <CompactHeader>
        <span>Process treemap</span>
        <strong>{chart.nodes.length}</strong>
      </CompactHeader>

      <Svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label="Treemap dos processos por consumo">
        {chart.nodes.map((node) => {
          const showName = node.width > 72 && node.height > 34;
          const showDetail = node.width > 96 && node.height > 54;

          return (
            <g key={`${node.pid}-${node.name}`} transform={`translate(${node.x}, ${node.y})`}>
              <rect
                width={node.width}
                height={node.height}
                rx="7"
                fill={node.fill}
                opacity="0.9"
                stroke="rgba(234, 255, 234, 0.22)"
              />
              <title>
                {node.name} · PID {node.pid} · CPU {formatPercent(node.cpu)} · MEM {formatPercent(node.mem)}
              </title>
              {showName ? (
                <text x="8" y="18" fill="#061107" fontSize="11" fontWeight="800">
                  {node.name.slice(0, 18)}
                </text>
              ) : null}
              {showDetail ? (
                <>
                  <text x="8" y="36" fill="#061107" fontSize="10">
                    PID {node.pid}
                  </text>
                  <text x="8" y="51" fill="#061107" fontSize="10">
                    CPU {formatPercent(node.cpu)}
                  </text>
                </>
              ) : null}
            </g>
          );
        })}
      </Svg>
    </ChartSurface>
  );
}

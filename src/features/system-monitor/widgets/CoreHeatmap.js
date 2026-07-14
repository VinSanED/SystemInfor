import { useMemo } from 'react';
import * as d3 from 'd3';

import { clampPercent, formatPercent } from '../utils/formatters';
import { ChartSurface, Svg } from './Widget.styles';

const WIDTH = 720;
const CELL_HEIGHT = 78;
const MARGIN = { top: 14, right: 14, bottom: 20, left: 14 };

export default function CoreHeatmap({ cores }) {
  const chart = useMemo(() => {
    const values = (Array.isArray(cores) ? cores : []).map((core, index) => ({
      id: index,
      load: clampPercent(core?.load ?? core),
      user: clampPercent(core?.loadUser || 0),
      system: clampPercent(core?.loadSystem || 0),
    }));

    const columnCount = Math.max(2, Math.ceil(Math.sqrt(values.length || 1)));
    const rowCount = Math.max(1, Math.ceil((values.length || 1) / columnCount));
    const height = MARGIN.top + MARGIN.bottom + rowCount * CELL_HEIGHT;
    const innerWidth = WIDTH - MARGIN.left - MARGIN.right;
    const innerHeight = height - MARGIN.top - MARGIN.bottom;

    const columns = d3.range(columnCount);
    const rows = d3.range(rowCount);
    const x = d3.scaleBand().domain(columns).range([0, innerWidth]).padding(0.12);
    const y = d3.scaleBand().domain(rows).range([0, innerHeight]).padding(0.16);

    const color = d3.scaleSequential()
      .domain([0, 100])
      .interpolator(d3.interpolateRgbBasis(['#05230f', '#8cff81', '#ffd166', '#ff5e7a']));

    return {
      height,
      cells: values.map((core) => {
        const column = core.id % columnCount;
        const row = Math.floor(core.id / columnCount);
        return {
          ...core,
          x: x(column),
          y: y(row),
          width: x.bandwidth(),
          height: y.bandwidth(),
          fill: color(core.load),
        };
      }),
    };
  }, [cores]);

  return (
    <ChartSurface>
      <Svg viewBox={`0 0 ${WIDTH} ${chart.height}`} role="img" aria-label="Heatmap de carga por nucleo">
        <g transform={`translate(${MARGIN.left}, ${MARGIN.top})`}>
          {chart.cells.map((cell) => (
            <g key={cell.id} transform={`translate(${cell.x}, ${cell.y})`}>
              <rect
                width={cell.width}
                height={cell.height}
                rx="8"
                fill={cell.fill}
                opacity="0.88"
                stroke="rgba(234, 255, 234, 0.28)"
              />
              <rect
                x="8"
                y={cell.height - 14}
                width={(cell.width - 16) * (cell.user / 100)}
                height="4"
                rx="2"
                fill="#6df9ff"
                opacity="0.84"
              />
              <rect
                x="8"
                y={cell.height - 8}
                width={(cell.width - 16) * (cell.system / 100)}
                height="4"
                rx="2"
                fill="#ff5bc8"
                opacity="0.72"
              />
              <text x="10" y="20" fill="#061107" fontSize="11" fontWeight="800">
                CORE {String(cell.id + 1).padStart(2, '0')}
              </text>
              <text x="10" y="42" fill="#061107" fontSize="20" fontWeight="800">
                {formatPercent(cell.load)}
              </text>
            </g>
          ))}
        </g>
      </Svg>
    </ChartSurface>
  );
}

import { useMemo, useState } from 'react';

import { formatPercent } from '../utils/formatters';
import { Panel, PanelHeader } from '../SystemMonitor.styles';
import {
  ProcessTableFrame,
  ProcessTools,
  ProcessVizGrid,
  TableWrap,
} from './Widget.styles';
import ProcessTreemap from './ProcessTreemap';

export default function ProcessExplorer({ processes }) {
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState('cpu');

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase();

    return [...processes]
      .filter((process) => {
        if (!term) return true;

        return `${process.name || ''} ${process.user || ''} ${process.command || ''}`
          .toLowerCase()
          .includes(term);
      })
      .sort((a, b) => {
        if (sortKey === 'mem') return Number(b.mem || 0) - Number(a.mem || 0);
        if (sortKey === 'pid') return Number(a.pid || 0) - Number(b.pid || 0);
        if (sortKey === 'name') return String(a.name || '').localeCompare(String(b.name || ''));
        return Number(b.cpu || 0) - Number(a.cpu || 0);
      })
      .slice(0, 36);
  }, [processes, query, sortKey]);

  return (
    <Panel span="full">
      <PanelHeader>
        <div>
          <span>Task manager</span>
          <h2>Processos</h2>
        </div>
        <ProcessTools>
          <input
            aria-label="Filtrar processos"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="filtrar pid, usuario, comando"
          />
          <select
            aria-label="Ordenar processos"
            value={sortKey}
            onChange={(event) => setSortKey(event.target.value)}
          >
            <option value="cpu">CPU</option>
            <option value="mem">MEM</option>
            <option value="pid">PID</option>
            <option value="name">Nome</option>
          </select>
        </ProcessTools>
      </PanelHeader>

      <ProcessVizGrid>
        <ProcessTreemap processes={rows} />

        <TableWrap>
          <ProcessTableFrame>
            <thead>
              <tr>
                <th>PID</th>
                <th>Nome</th>
                <th>CPU</th>
                <th>MEM</th>
                <th>Estado</th>
                <th>Usuario</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((process) => (
                <tr key={`${process.pid}-${process.name}`}>
                  <td>{process.pid}</td>
                  <td title={process.command || process.name}>{process.name || process.command || '-'}</td>
                  <td>{formatPercent(process.cpu)}</td>
                  <td>{formatPercent(process.mem)}</td>
                  <td>{process.state || '-'}</td>
                  <td>{process.user || '-'}</td>
                </tr>
              ))}
            </tbody>
          </ProcessTableFrame>
        </TableWrap>
      </ProcessVizGrid>
    </Panel>
  );
}

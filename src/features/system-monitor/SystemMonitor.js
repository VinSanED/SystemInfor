import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';

import {
  CommandBar,
  CompactHeader,
  ControlButton,
  CoreCell,
  CoreGrid,
  CpuContent,
  Dashboard,
  ErrorLine,
  GaugePanel,
  Hero,
  HistoryPanel,
  Identity,
  Kicker,
  LogoShell,
  MainGrid,
  MatrixLayer,
  MeterRowFrame,
  MetricCardFrame,
  MetricGrid,
  Panel,
  PanelHeader,
  ProcessTableFrame,
  ProcessTools,
  RadialGaugeFrame,
  Shell,
  SparkBarsFrame,
  SpecList,
  StatusPill,
  Subtitle,
  TableWrap,
  Title,
} from './SystemMonitor.styles';

const REFRESH_INTERVAL = 3000;
const MAX_HISTORY_POINTS = 54;

const codeLines = [
  'sys.watch /proc/loadavg --stream',
  'mem.scan active:ram free:cache swap:null',
  'pid.trace cpu>0.7 sort:hot',
  'remote.htop bind:lan mode:read-only',
  'kernel.tick cores:online telemetry:live',
  'matrix.pipe lime-code status:armed',
];

function clampPercent(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.max(0, Math.min(100, number));
}

function bytesToGib(bytes) {
  const number = Number(bytes);
  if (!Number.isFinite(number) || number <= 0) return '0.0 GiB';
  return `${(number / 1024 ** 3).toFixed(1)} GiB`;
}

function formatPercent(value) {
  return `${clampPercent(value).toFixed(1)}%`;
}

function formatClock(timestamp) {
  const time = Number(timestamp);
  if (!Number.isFinite(time)) return '--:--:--';

  return new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date(time));
}

function formatUptime(seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);

  if (days > 0) return `${days}d ${hours}h ${minutes}m`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

function getLoadValue(snapshot) {
  const live = Number(snapshot?.curLoad);
  if (Number.isFinite(live)) return live;

  const history = Array.isArray(snapshot?.listLoad) ? snapshot.listLoad : [];
  return Number(history[history.length - 1]) || 0;
}

function getHistory(snapshot) {
  const history = Array.isArray(snapshot?.listLoad) ? snapshot.listLoad : [];
  const clean = history
    .map((value) => clampPercent(value))
    .filter((value) => Number.isFinite(value));

  if (clean.length > 1) return clean.slice(-MAX_HISTORY_POINTS);

  const current = clampPercent(getLoadValue(snapshot));
  return [current, current, current, current, current, current];
}

function useSystemSnapshot(initialSnapshot) {
  const [snapshot, setSnapshot] = useState(initialSnapshot);
  const [status, setStatus] = useState('sample');
  const [lastError, setLastError] = useState('');
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let timer;

    async function loadSnapshot() {
      try {
        setStatus((current) => (current === 'live' ? 'syncing' : 'connecting'));

        const response = await fetch('/api/system');
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const payload = await response.json();
        const nextSnapshot = payload.systemInf || payload;

        if (!cancelled && nextSnapshot) {
          setSnapshot(nextSnapshot);
          setStatus(payload.source === 'sample' ? 'sample' : 'live');
          setLastError('');
        }
      } catch (error) {
        if (!cancelled) {
          setStatus('sample');
          setLastError(error.message || 'Falha ao ler API local');
        }
      }
    }

    loadSnapshot();

    if (autoRefresh) {
      timer = setInterval(loadSnapshot, REFRESH_INTERVAL);
    }

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [autoRefresh]);

  return { snapshot, status, lastError, autoRefresh, setAutoRefresh };
}

function MetricCard({ label, value, detail, tone = 'green' }) {
  return (
    <MetricCardFrame tone={tone}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </MetricCardFrame>
  );
}

function RadialGauge({ label, value, caption }) {
  const percent = clampPercent(value);

  return (
    <GaugePanel>
      <RadialGaugeFrame
        style={{ '--value': `${percent}%` }}
        aria-label={`${label}: ${formatPercent(percent)}`}
      >
        <div>
          <strong>{formatPercent(percent)}</strong>
          <span>{label}</span>
        </div>
      </RadialGaugeFrame>
      <p>{caption}</p>
    </GaugePanel>
  );
}

function SparkBars({ values }) {
  const max = Math.max(...values, 12);

  return (
    <SparkBarsFrame aria-label="Historico de carga">
      {values.map((value, index) => {
        const height = Math.max(8, (value / max) * 100);

        return (
          <span
            key={`${index}-${value}`}
            style={{ '--height': `${height}%` }}
            title={`${value.toFixed(1)}%`}
          />
        );
      })}
    </SparkBarsFrame>
  );
}

function CpuCoreGrid({ cores }) {
  const list = Array.isArray(cores) ? cores : [];

  return (
    <CoreGrid>
      {list.map((core, index) => {
        const load = clampPercent(core?.load ?? core);

        return (
          <CoreCell key={`core-${index}`}>
            <div>
              <span>Core {String(index + 1).padStart(2, '0')}</span>
              <strong>{formatPercent(load)}</strong>
            </div>
            <i style={{ '--width': `${load}%` }} />
          </CoreCell>
        );
      })}
    </CoreGrid>
  );
}

function MeterRow({ label, value, used, total }) {
  const percent = total > 0 ? clampPercent((used / total) * 100) : clampPercent(value);

  return (
    <MeterRowFrame>
      <div>
        <span>{label}</span>
        <strong>{formatPercent(percent)}</strong>
      </div>
      <i>
        <b style={{ '--width': `${percent}%` }} />
      </i>
    </MeterRowFrame>
  );
}

function ProcessTable({ processes }) {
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
    </Panel>
  );
}

export default function SystemMonitor({ initialSnapshot }) {
  const { snapshot, status, lastError, autoRefresh, setAutoRefresh } =
    useSystemSnapshot(initialSnapshot);

  const cpuLoad = clampPercent(getLoadValue(snapshot));
  const ramPercent = snapshot.RamTotal ? (snapshot.UsedRam / snapshot.RamTotal) * 100 : 0;
  const swapPercent = snapshot.swapTotal ? (snapshot.swapUsed / snapshot.swapTotal) * 100 : 0;
  const disk = snapshot.capacidadeArmazenamento || {};
  const diskSize = bytesToGib(disk.size);
  const history = getHistory(snapshot);
  const processes = Array.isArray(snapshot.listProcesses) ? snapshot.listProcesses : [];
  const endpoint = snapshot.eP || 'local';
  const cpuName = [snapshot.CpuArquiterura, snapshot.CpuFab].filter(Boolean).join(' ');
  const sourceLabel = status === 'live' || status === 'syncing' ? 'LIVE' : 'SAMPLE';

  return (
    <Dashboard>
      <MatrixLayer aria-hidden="true">
        {codeLines.map((line, index) => (
          <span key={line} style={{ '--delay': `${index * -2.7}s`, '--left': `${index * 16}%` }}>
            {line}
          </span>
        ))}
      </MatrixLayer>

      <Shell>
        <Hero>
          <Identity>
            <LogoShell>
              <Image src="/assets/logo_system.png" width={76} height={76} alt="SystemInfor" priority />
            </LogoShell>
            <div>
              <Kicker>remote htop / hardware monitor</Kicker>
              <Title>SystemInfor</Title>
              <Subtitle>{cpuName || 'Sistema local'} conectado em {endpoint}</Subtitle>
            </div>
          </Identity>

          <CommandBar>
            <StatusPill tone={status === 'sample' ? 'sample' : 'live'}>{sourceLabel}</StatusPill>
            <ControlButton type="button" onClick={() => setAutoRefresh((value) => !value)}>
              {autoRefresh ? 'Pausar' : 'Auto'}
            </ControlButton>
            <ControlButton type="button" onClick={() => window.location.reload()}>
              Recarregar
            </ControlButton>
          </CommandBar>
        </Hero>

        {lastError ? <ErrorLine>API local: {lastError}</ErrorLine> : null}

        <MetricGrid>
          <MetricCard label="CPU load" value={formatPercent(cpuLoad)} detail={`${snapshot.CpuNucleos || 0} nucleos`} />
          <MetricCard label="RAM usada" value={formatPercent(ramPercent)} detail={`${bytesToGib(snapshot.UsedRam)} / ${bytesToGib(snapshot.RamTotal)}`} tone="cyan" />
          <MetricCard label="Temperatura" value={snapshot.CpuTermo ? `${Number(snapshot.CpuTermo).toFixed(0)} C` : '--'} detail="sensor CPU" tone="amber" />
          <MetricCard label="Uptime" value={formatUptime(snapshot.upTime)} detail={formatClock(snapshot.localTime)} tone="magenta" />
        </MetricGrid>

        <MainGrid>
          <Panel span="cpu">
            <PanelHeader>
              <div>
                <span>Compute core</span>
                <h2>CPU</h2>
              </div>
              <strong>{Number(snapshot.velRealCPU || snapshot.CpuVel || 0).toFixed(2)} GHz</strong>
            </PanelHeader>

            <CpuContent>
              <RadialGauge label="Carga" value={cpuLoad} caption={`Base clock ${snapshot.CpuVel || '-'} GHz`} />
              <HistoryPanel>
                <CompactHeader>
                  <span>Load stream</span>
                  <strong>{Number(snapshot.LoadAVG || 0).toFixed(2)}</strong>
                </CompactHeader>
                <SparkBars values={history} />
              </HistoryPanel>
            </CpuContent>
          </Panel>

          <Panel>
            <PanelHeader>
              <div>
                <span>Memory map</span>
                <h2>RAM / Swap</h2>
              </div>
              <strong>{bytesToGib(snapshot.RamTotal)}</strong>
            </PanelHeader>
            <MeterRow label="RAM" used={snapshot.UsedRam} total={snapshot.RamTotal} />
            <MeterRow label="Ativa" used={snapshot.ActiveRam} total={snapshot.RamTotal} />
            <MeterRow label="Livre" used={snapshot.FreRam} total={snapshot.RamTotal} />
            <MeterRow label="Swap" value={swapPercent} />
          </Panel>

          <Panel>
            <PanelHeader>
              <div>
                <span>Storage bus</span>
                <h2>Disco</h2>
              </div>
              <strong>{disk.type || 'drive'}</strong>
            </PanelHeader>
            <SpecList>
              <div><dt>Modelo</dt><dd>{disk.name || '-'}</dd></div>
              <div><dt>Vendor</dt><dd>{disk.vendor || '-'}</dd></div>
              <div><dt>Tamanho</dt><dd>{diskSize}</dd></div>
              <div><dt>Interface</dt><dd>{disk.interfaceType || '-'}</dd></div>
            </SpecList>
          </Panel>

          <Panel span="full">
            <PanelHeader>
              <div>
                <span>Thread heat</span>
                <h2>Nucleos</h2>
              </div>
              <strong>{snapshot.CpuNucleos || 0}</strong>
            </PanelHeader>
            <CpuCoreGrid cores={snapshot.proftPerCore || snapshot.VelCpuPerCore} />
          </Panel>
        </MainGrid>

        <ProcessTable processes={processes} />
      </Shell>
    </Dashboard>
  );
}

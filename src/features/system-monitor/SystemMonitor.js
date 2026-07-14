import Image from 'next/image';

import { useSystemSnapshot } from './hooks/useSystemSnapshot';
import {
  bytesToGib,
  clampPercent,
  formatClock,
  formatPercent,
  formatUptime,
  getHistory,
  getLoadValue,
} from './utils/formatters';
import CoreHeatmap from './widgets/CoreHeatmap';
import CpuGauge from './widgets/CpuGauge';
import LoadStreamChart from './widgets/LoadStreamChart';
import MemoryDonutChart from './widgets/MemoryDonutChart';
import MetricCard from './widgets/MetricCard';
import ProcessExplorer from './widgets/ProcessExplorer';
import {
  CommandBar,
  ControlButton,
  CpuContent,
  Dashboard,
  ErrorLine,
  Hero,
  Identity,
  Kicker,
  LogoShell,
  MainGrid,
  MatrixLayer,
  MetricGrid,
  Panel,
  PanelHeader,
  Shell,
  SpecList,
  StatusPill,
  Subtitle,
  Title,
} from './SystemMonitor.styles';

const codeLines = [
  'sys.watch /proc/loadavg --stream',
  'mem.scan active:ram free:cache swap:null',
  'pid.trace cpu>0.7 sort:hot',
  'remote.htop bind:lan mode:read-only',
  'kernel.tick cores:online telemetry:live',
  'matrix.pipe lime-code status:armed',
];

export default function SystemMonitor({ initialSnapshot }) {
  const { snapshot, status, lastError, autoRefresh, setAutoRefresh } =
    useSystemSnapshot(initialSnapshot);

  const cpuLoad = clampPercent(getLoadValue(snapshot));
  const ramPercent = snapshot.RamTotal ? (snapshot.UsedRam / snapshot.RamTotal) * 100 : 0;
  const disk = snapshot.capacidadeArmazenamento || {};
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
              <CpuGauge label="Carga" value={cpuLoad} caption={`Base clock ${snapshot.CpuVel || '-'} GHz`} />
              <LoadStreamChart values={history} average={snapshot.LoadAVG} />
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
            <MemoryDonutChart
              total={snapshot.RamTotal}
              used={snapshot.UsedRam}
              active={snapshot.ActiveRam}
              free={snapshot.FreRam}
              swapUsed={snapshot.swapUsed}
              swapTotal={snapshot.swapTotal}
            />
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
              <div><dt>Tamanho</dt><dd>{bytesToGib(disk.size)}</dd></div>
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
            <CoreHeatmap cores={snapshot.proftPerCore || snapshot.VelCpuPerCore} />
          </Panel>
        </MainGrid>

        <ProcessExplorer processes={processes} />
      </Shell>
    </Dashboard>
  );
}

import fs from 'fs/promises';
import path from 'path';
import si from 'systeminformation';

const HISTORY_LIMIT = 90;

const loadHistory = [];
const speedHistory = [];
const timeHistory = [];
let readCount = 0;

function pushHistory(list, value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return list;

  list.push(number);
  if (list.length > HISTORY_LIMIT) {
    list.splice(0, list.length - HISTORY_LIMIT);
  }

  return list;
}

async function safeRead(label, reader, fallback) {
  try {
    const value = await reader();
    return value ?? fallback;
  } catch (error) {
    console.warn(`system snapshot: ${label} unavailable`, error.message);
    return fallback;
  }
}

export async function readSampleSnapshot() {
  const filePath = path.join(process.cwd(), 'systemInfo.json');
  const content = await fs.readFile(filePath, 'utf8');
  return JSON.parse(content);
}

function pickNetworkAddress(interfaces) {
  const list = Array.isArray(interfaces) ? interfaces : [];
  const external = list.find((item) => item.ip4 && !item.internal);
  const any = list.find((item) => item.ip4);
  return external?.ip4 || any?.ip4 || '127.0.0.1';
}

export async function collectSystemSnapshot(sample) {
  const [
    time,
    system,
    cpu,
    load,
    speed,
    temperature,
    memory,
    disks,
    processes,
    network,
  ] = await Promise.all([
    safeRead('time', () => si.time(), {}),
    safeRead('system', () => si.system(), sample.syste || {}),
    safeRead('cpu', () => si.cpu(), {}),
    safeRead('currentLoad', () => si.currentLoad(), {}),
    safeRead('cpuCurrentSpeed', () => si.cpuCurrentSpeed(), {}),
    safeRead('cpuTemperature', () => si.cpuTemperature(), {}),
    safeRead('mem', () => si.mem(), {}),
    safeRead('diskLayout', () => si.diskLayout(), []),
    safeRead('processes', () => si.processes(), {}),
    safeRead('networkInterfaces', () => si.networkInterfaces(), []),
  ]);

  const ipAddress = pickNetworkAddress(network);
  const now = Number(time.current) || Date.now();
  const currentLoad = Number(load.currentLoad ?? load.avgLoad ?? sample.curLoad ?? 0);
  const currentSpeed = Number(speed.avg ?? cpu.speed ?? sample.velRealCPU ?? 0);

  pushHistory(loadHistory, currentLoad);
  pushHistory(speedHistory, currentSpeed);
  pushHistory(timeHistory, now);
  readCount += 1;

  const processList = Array.isArray(processes.list) ? processes.list : sample.listProcesses || [];
  const sortedProcesses = [...processList]
    .sort((a, b) => {
      const cpuDelta = Number(b.cpu || 0) - Number(a.cpu || 0);
      if (Math.abs(cpuDelta) > 0.01) return cpuDelta;
      return Number(b.mem || 0) - Number(a.mem || 0);
    })
    .slice(0, 120);

  return {
    upTime: Number(time.uptime) || sample.upTime || 0,
    localTime: now,
    eP: `http://${ipAddress}:3000/api/system`,
    syste: system,
    listTime: [...timeHistory],

    CpuArquiterura: cpu.manufacturer || sample.CpuArquiterura || '',
    CpuFab: cpu.brand || sample.CpuFab || '',
    CpuCache: cpu.cache || sample.CpuCache || {},
    CpuNucleos: cpu.cores || sample.CpuNucleos || speed.cores?.length || 0,
    CpuVel: Number(cpu.speed) || sample.CpuVel || 0,
    CpuSock: cpu.socket || sample.CpuSock || '',

    swapTotal: Number(memory.swaptotal) || sample.swapTotal || 0,
    swapFree: Number(memory.swapfree) || sample.swapFree || 0,
    swapUsed: Number(memory.swapused) || sample.swapUsed || 0,
    RamTotal: Number(memory.total) || sample.RamTotal || 0,
    FreRam: Number(memory.free) || sample.FreRam || 0,
    UsedRam: Number(memory.used) || sample.UsedRam || 0,
    ActiveRam: Number(memory.active) || sample.ActiveRam || 0,

    capacidadeArmazenamento: disks[0] || sample.capacidadeArmazenamento || {},

    velRealCPU: currentSpeed,
    listLoad: [...loadHistory],
    listSpeed: [...speedHistory],
    VelCpuPerCore: Array.isArray(speed.cores) ? speed.cores : sample.VelCpuPerCore || [],
    LoadAVG: Number(load.avgLoad) || sample.LoadAVG || 0,
    curLoad: currentLoad,
    proftPerCore: Array.isArray(load.cpus) ? load.cpus : sample.proftPerCore || [],
    CpuTermo: Number(temperature.main) || sample.CpuTermo || 0,

    allNunber: Number(processes.all) || sortedProcesses.length || sample.allNunber || 0,
    listProcesses: sortedProcesses,
    cont: readCount,
    source: 'live',
  };
}

export async function getSystemSnapshot() {
  const sample = await readSampleSnapshot();

  try {
    const systemInf = await collectSystemSnapshot(sample);
    return { source: 'live', systemInf };
  } catch (error) {
    console.error('system snapshot: live collection failed', error);
    return {
      source: 'sample',
      systemInf: {
        ...sample,
        localTime: Date.now(),
        source: 'sample',
      },
    };
  }
}

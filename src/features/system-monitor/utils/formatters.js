export const MAX_HISTORY_POINTS = 54;

export function clampPercent(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.max(0, Math.min(100, number));
}

export function bytesToGib(bytes) {
  const number = Number(bytes);
  if (!Number.isFinite(number) || number <= 0) return '0.0 GiB';
  return `${(number / 1024 ** 3).toFixed(1)} GiB`;
}

export function formatPercent(value) {
  return `${clampPercent(value).toFixed(1)}%`;
}

export function formatClock(timestamp) {
  const time = Number(timestamp);
  if (!Number.isFinite(time)) return '--:--:--';

  return new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date(time));
}

export function formatUptime(seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);

  if (days > 0) return `${days}d ${hours}h ${minutes}m`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

export function getLoadValue(snapshot) {
  const live = Number(snapshot?.curLoad);
  if (Number.isFinite(live)) return live;

  const history = Array.isArray(snapshot?.listLoad) ? snapshot.listLoad : [];
  return Number(history[history.length - 1]) || 0;
}

export function getHistory(snapshot) {
  const history = Array.isArray(snapshot?.listLoad) ? snapshot.listLoad : [];
  const clean = history
    .map((value) => clampPercent(value))
    .filter((value) => Number.isFinite(value));

  if (clean.length > 1) return clean.slice(-MAX_HISTORY_POINTS);

  const current = clampPercent(getLoadValue(snapshot));
  return [current, current, current, current, current, current];
}

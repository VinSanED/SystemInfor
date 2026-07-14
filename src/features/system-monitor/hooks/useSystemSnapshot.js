import { useEffect, useState } from 'react';

const REFRESH_INTERVAL = 3000;

export function useSystemSnapshot(initialSnapshot) {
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

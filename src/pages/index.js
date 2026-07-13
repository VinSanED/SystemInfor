import Head from 'next/head';

import SystemMonitor from '@/features/system-monitor/SystemMonitor';
import sampleSnapshot from '../../systemInfo.json';

export default function Home() {
  return (
    <>
      <Head>
        <title>SystemInfor | Remote System Monitor</title>
        <meta
          name="description"
          content="SystemInfor e um monitor remoto de hardware, sistema operacional e processos."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <SystemMonitor initialSnapshot={sampleSnapshot} />
    </>
  );
}

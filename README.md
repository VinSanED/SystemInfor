# SystemInfor

Remote htop for the browser: a cyber-styled system monitor for hardware, operating system health and process visibility.

SystemInfor is a Next.js portfolio project that turns local machine telemetry into a responsive web cockpit. It reads live data from the host with `systeminformation`, exposes a small API contract and renders a Matrix/lime-code dashboard built with Stitches.

## Highlights

- Live CPU load, clock, temperature and per-core activity.
- RAM, active memory, free memory and swap meters.
- Disk identity panel with model, vendor, size and interface.
- Process table with filtering and sorting by CPU, memory, PID or name.
- Automatic refresh every 3 seconds, with pause/reload controls.
- Safe sample fallback using `systemInfo.json` when live telemetry is unavailable.
- Stitches-based visual system with cyber green, cyan, amber and magenta accents.

## Stack

- Next.js 13 Pages Router
- React 18
- Stitches
- systeminformation

## Project Structure

```text
src/
  features/
    system-monitor/
      SystemMonitor.js          # Dashboard behavior and composition
      SystemMonitor.styles.js   # Stitches components for the cockpit
  pages/
    api/
      system.js                 # Public telemetry endpoint
    _app.js                     # Global Stitches setup
    _document.js                # Server-side Stitches CSS
    index.js                    # Portfolio entry page
  server/
    system/
      snapshot.js               # Live telemetry collector and sample fallback
  shared/
    styles/
      globalStyles.js
      stitches.js
```

## Getting Started

Install dependencies:

```bash
yarn install
```

Run the development server:

```bash
yarn dev
```

Open:

```text
http://localhost:3000
```

Build for production:

```bash
yarn build
yarn start
```

## API

`GET /api/system`

Returns:

```json
{
  "source": "live",
  "systemInf": {
    "curLoad": 18.5,
    "RamTotal": 16719699968,
    "UsedRam": 10000437248,
    "listProcesses": []
  }
}
```

If live data cannot be collected, the endpoint responds with `source: "sample"` and serves the bundled `systemInfo.json` snapshot.

## Current Scope

SystemInfor is currently a read-only monitoring interface. It does not kill processes, execute shell commands, alter system settings or expose remote administrative actions.

The intended product direction is a browser-based task manager and hardware monitor that can later grow into authenticated remote monitoring.

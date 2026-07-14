# SystemInfor

Remote htop for the browser: a cyber-styled system monitor for hardware, operating system health and process visibility.

SystemInfor is a Next.js portfolio project that turns local machine telemetry into a responsive web cockpit. It reads live data from the host with `systeminformation`, exposes a small API contract and renders a Matrix/lime-code dashboard built with Stitches and D3.js.

![tela sisteminfo](./i2.png)

![tela sisteminfo](./i3.png)
## Highlights

- Live CPU load, clock, temperature and per-core activity.
- D3 radial gauge, temporal stream, memory donut, core heatmap and process treemap.
- RAM, active memory, free memory and swap composition.
- Disk identity panel with model, vendor, size and interface.
- Process table with filtering and sorting by CPU, memory, PID or name.
- Automatic refresh every 3 seconds, with pause/reload controls.
- Safe sample fallback using `systemInfo.json` when live telemetry is unavailable.
- Stitches-based visual system with cyber green, cyan, amber and magenta accents.

## Stack

- Next.js 13 Pages Router
- React 18
- Stitches
- D3.js
- systeminformation

## Project Structure

```text
src/
  features/
    system-monitor/
      hooks/
        useSystemSnapshot.js     # API polling and refresh controls
      utils/
        formatters.js            # Formatting and telemetry normalization
      widgets/
        CoreHeatmap.js           # D3 scaleBand + scaleSequential
        CpuGauge.js              # D3 scaleLinear + arc
        LoadStreamChart.js       # D3 line + area + ticks
        MemoryDonutChart.js      # D3 pie + arc
        ProcessExplorer.js       # Search/sort + process visualization
        ProcessTreemap.js        # D3 hierarchy + treemap
        Widget.styles.js         # Shared widget surfaces
      SystemMonitor.js          # Dashboard behavior and composition
      SystemMonitor.styles.js   # Stitches layout for the cockpit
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

![tela sisteminfo](./i4.png)

If live data cannot be collected, the endpoint responds with `source: "sample"` and serves the bundled `systemInfo.json` snapshot.

## D3 Visualizations

- `CpuGauge`: radial gauge made with `d3.scaleLinear`, `d3.arc`, computed ticks and segmented threshold bands.
- `LoadStreamChart`: smoothed time-series stream using `d3.line`, `d3.area`, `curveCatmullRom`, grid ticks, mean line and deviation markers.
- `MemoryDonutChart`: multiring memory composition using `d3.pie` and `d3.arc`.
- `CoreHeatmap`: per-core heatmap using `d3.scaleBand` for layout and `d3.scaleSequential` for load intensity.
- `ProcessTreemap`: process footprint map using `d3.hierarchy`, `sum`, `sort` and `d3.treemap`.

## Current Scope

SystemInfor is currently a read-only monitoring interface. It does not kill processes, execute shell commands, alter system settings or expose remote administrative actions.

The intended product direction is a browser-based task manager and hardware monitor that can later grow into authenticated remote monitoring.


![tela sisteminfo](./i5.png)
import { useMemo, useState } from 'react';
import TimeSeries from '../../components/TimeSeries.tsx';
import { decodeDs18b20, type DSPoint } from '../../decoders/ds18b20_demo.ts';

const SAMPLE = `[
  {"timestamp":"2025-08-10T18:00:00Z","tempC":24.6},
  {"timestamp":"2025-08-10T18:00:05Z","tempC":24.7},
  {"timestamp":"2025-08-10T18:00:10Z","tempC":24.8}
]`;

export default function Ds18b20Demo() {
  const [raw, setRaw] = useState(SAMPLE);
  const [yLabel, setYLabel] = useState('Temperature (°C)');
  const [xLabel, setXLabel] = useState('Time (UTC)');
  const [lineColor, setLineColor] = useState('#0ea5e9');

  const series = useMemo(() => {
    try {
      const parsed = JSON.parse(raw) as DSPoint[];
      return decodeDs18b20(parsed);
    } catch {
      return [];
    }
  }, [raw]);

  return (
    <div style={{ display: 'grid', gap: 16, gridTemplateColumns: '1fr' }}>
      <h2>DS18B20 Demo (paste JSON & plot)</h2>

      <div style={{ display: 'grid', gap: 8 }}>
        <label>Paste array of points (timestamp, tempC)</label>
        <textarea
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          rows={8}
          style={{ width: '100%', fontFamily: 'monospace' }}
        />
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <label>Y Axis Label</label><br />
          <input value={yLabel} onChange={(e) => setYLabel(e.target.value)} />
        </div>
        <div>
          <label>X Axis Label</label><br />
          <input value={xLabel} onChange={(e) => setXLabel(e.target.value)} />
        </div>
        <div>
          <label>Line Color</label><br />
          <input type="color" value={lineColor} onChange={(e) => setLineColor(e.target.value)} />
        </div>
      </div>

      <TimeSeries
        data={series}
        yLabel={yLabel}
        xLabel={xLabel}
        lineColor={lineColor}
        height={320}
      />
    </div>
  );
}

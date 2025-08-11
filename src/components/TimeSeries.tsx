import { useEffect, useRef } from 'react';
import {
  Chart,
  registerables,
  type ChartConfiguration,
} from 'chart.js';
import 'chartjs-adapter-date-fns';

Chart.register(...registerables);

type Point = { t: Date; y: number };

export default function TimeSeries({
  data,
  yLabel = 'Temperature (°C)',
  xLabel = 'Time',
  lineColor = 'rgb(255, 99, 132)',
  height = 280,
}: {
  data: Point[];
  yLabel?: string;
  xLabel?: string;
  lineColor?: string;
  height?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    chartRef.current?.destroy();

    // NOTE: TData is `ScatterDataPoint[]`, but we can just type it as {x:number,y:number}[]
    const cfg: ChartConfiguration<'line', { x: number; y: number }[]> = {
      type: 'line',
      data: {
        datasets: [
          {
            label: yLabel,
            // ✅ convert Date → ms timestamp so TS is happy
            data: data.map(p => ({ x: p.t.getTime(), y: p.y })),
            borderColor: lineColor,
            backgroundColor: 'transparent',
            pointRadius: 1.5,
            tension: 0.15,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        parsing: false,
        animation: false,
        scales: {
          x: {
            type: 'time',
            time: { tooltipFormat: "yyyy-MM-dd HH:mm:ss'Z'" },
            title: { display: true, text: xLabel },
          },
          y: {
            title: { display: true, text: yLabel },
            ticks: { precision: 2 },
          },
        },
        plugins: { legend: { display: false }, tooltip: { intersect: false, mode: 'index' } },
      },
    };

    chartRef.current = new Chart(canvasRef.current, cfg);
    return () => chartRef.current?.destroy();
  }, [data, yLabel, xLabel, lineColor]);

  return (
    <div style={{ width: '100%', height }}>
      <canvas ref={canvasRef} />
    </div>
  );
}

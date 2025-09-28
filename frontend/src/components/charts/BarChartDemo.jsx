import React from 'react';
import '../../components/styles.css';

export default function BarChartDemo({ data = [{ label: 'Raw', value: 80 }, { label: 'Recycled', value: 50 }], width = 320, height = 160 }) {
  const max = Math.max(...data.map(d => d.value), 1);
  const barWidth = Math.floor(width / data.length) - 12;

  return (
    <svg className="chart-bar" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
      {data.map((d, i) => {
        const h = (d.value / max) * (height - 30);
        const x = i * (barWidth + 12) + 18;
        const y = height - h - 18;
        return (
          <g key={i}>
            <rect x={x} y={y} width={barWidth} height={h} rx="6" className="bar-rect" />
            <text x={x + barWidth / 2} y={height - 2} textAnchor="middle" className="bar-label">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

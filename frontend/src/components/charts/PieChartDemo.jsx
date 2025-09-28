import React from 'react';
import '../../components/styles.css';

export default function PieChartDemo({ data = [{ label: 'Scope 1', value: 45 }, { label: 'Scope 2', value: 30 }, { label: 'Scope 3', value: 25 }], size = 180 }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  let start = 0;
  const radius = size / 2;

  function polarToCartesian(cx, cy, r, angle) {
    const rad = (angle - 90) * (Math.PI / 180);
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function arcPath(cx, cy, r, startAngle, endAngle) {
    const startP = polarToCartesian(cx, cy, r, endAngle);
    const endP = polarToCartesian(cx, cy, r, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    return `M ${cx} ${cy} L ${startP.x} ${startP.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${endP.x} ${endP.y} Z`;
  }

  return (
    <svg className="chart-pie" viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      {data.map((d, i) => {
        const sliceAngle = (d.value / total) * 360;
        const path = arcPath(radius, radius, radius - 4, start, start + sliceAngle);
        start += sliceAngle;
        const colors = ['#34D399', '#60A5FA', '#FBBF24', '#A78BFA'];
        return <path d={path} key={i} fill={colors[i % colors.length]} stroke="#ffffff" strokeWidth="0.5" />;
      })}
    </svg>
  );
}

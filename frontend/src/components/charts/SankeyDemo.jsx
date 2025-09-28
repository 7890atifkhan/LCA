import React from 'react';
import '../../components/styles.css';

// A simple illustrative Sankey-like flow using SVG
export default function SankeyDemo({ width = 520, height = 220 }) {
  // Simple hard-coded nodes and links (mock data for demo)
  const nodes = [
    { id: 'Raw', x: 20, y: 30 },
    { id: 'Process', x: 210, y: 20 },
    { id: 'Recycled', x: 20, y: 140 },
    { id: 'Product', x: 420, y: 70 },
  ];

  const links = [
    { from: 'Raw', to: 'Process', value: 60, color: '#6FCF97' },
    { from: 'Recycled', to: 'Process', value: 40, color: '#34D399' },
    { from: 'Process', to: 'Product', value: 100, color: '#60A5FA' },
  ];

  function pathFor(link) {
    const s = nodes.find(n => n.id === link.from);
    const t = nodes.find(n => n.id === link.to);
    const startX = s.x + 90;
    const startY = s.y + 18;
    const endX = t.x;
    const endY = t.y + 18;
    const midX = (startX + endX) / 2;
    const widthFactor = Math.max(6, link.value / 4);
    return `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;
  }

  return (
    <svg className="chart-sankey" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
      {links.map((l, i) => (
        <path key={i} d={pathFor(l)} stroke={l.color} strokeWidth={Math.max(6, l.value / 4)} fill="none" strokeLinecap="round" opacity="0.9" />
      ))}

      {nodes.map((n, i) => (
        <g key={i} transform={`translate(${n.x}, ${n.y})`}>
          <rect width="90" height="36" rx="8" className="node-rect" />
          <text x="12" y="22" className="node-label">{n.id}</text>
        </g>
      ))}
    </svg>
  );
}

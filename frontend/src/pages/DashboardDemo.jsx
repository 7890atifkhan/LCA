import React from 'react';
import '../components/styles.css';
import SankeyDemo from '../components/charts/SankeyDemo';
import PieChartDemo from '../components/charts/PieChartDemo';
import BarChartDemo from '../components/charts/BarChartDemo';

export default function DashboardDemo() {
  function handleExportCSV() {
    const rows = [
      ['Flow', 'Value'],
      ['Raw to Process', 60],
      ['Recycled to Process', 40],
      ['Process to Product', 100],
    ];
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lca-demo.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="page page--dashboard">
      <section className="panel">
        <h2 className="panel__title">Interactive Demo Dashboard</h2>
        <p className="panel__desc">Enter mock process inputs and generate a demo LCA visualization.</p>

        <div className="dashboard-grid">
          <div className="dashboard-grid__item dashboard-grid__sankey">
            <h3 className="chart-title">Material & Energy Flow</h3>
            <SankeyDemo />
          </div>

          <div className="dashboard-grid__item dashboard-grid__right">
            <div className="chart-card">
              <h4 className="chart-title">GHG Emissions Share</h4>
              <PieChartDemo />
            </div>

            <div className="chart-card">
              <h4 className="chart-title">Energy Use: Raw vs Recycled</h4>
              <BarChartDemo />
            </div>

            <div className="export-actions">
              <button className="lca-btn lca-btn--primary" onClick={handleExportCSV}>Export CSV</button>
              <button className="lca-btn lca-btn--ghost">Export PDF</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

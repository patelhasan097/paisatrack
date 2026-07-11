'use strict';

const PALETTE = [
  '#7C3AED','#10B981','#F59E0B','#EF4444','#3B82F6',
  '#EC4899','#8B5CF6','#14B8A6','#F97316','#06B6D4',
  '#84CC16','#A855F7','#FB923C','#34D399'
];

let _mini = null, _bar = null, _donut = null;

Chart.defaults.color         = '#9898BB';
Chart.defaults.font.family   = "'Inter', sans-serif";
Chart.defaults.font.size     = 12;

/* ── Helpers ───────────────────────────────────────────── */
function byCategory(txns) {
  return txns.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});
}

function getMonths(period) {
  const now    = new Date();
  const count  = period === 'month' ? 1 : period === '3months' ? 3 : 12;
  const months = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2,'0')}`);
  }
  return months;
}

function catLabel(id) {
  const c = CATEGORIES.find(x => x.id === id);
  return c ? `${c.emoji} ${c.label}` : id;
}

function shortNum(n) {
  const sym = (window.APP && APP.settings.currency) || '₹';
  if (n >= 1e7)  return sym + (n / 1e7).toFixed(1) + 'Cr';
  if (n >= 1e5)  return sym + (n / 1e5).toFixed(1) + 'L';
  if (n >= 1e3)  return sym + (n / 1e3).toFixed(1) + 'K';
  return sym + n;
}

/* ── Mini Donut (Dashboard) ────────────────────────────── */
function renderMiniDonut(txns) {
  const ctx     = document.getElementById('miniDonutChart');
  const legendEl = document.getElementById('mini-legend');
  if (!ctx) return;

  if (_mini) { _mini.destroy(); _mini = null; }

  const expenses = txns.filter(t => t.type === 'expense');
  const map      = byCategory(expenses);
  const sorted   = Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 6);

  if (!sorted.length) {
    ctx.style.display    = 'none';
    legendEl.innerHTML   = '<div class="legend-empty">No spending this month</div>';
    return;
  }

  ctx.style.display = 'block';
  const labels = sorted.map(([k]) => catLabel(k));
  const data   = sorted.map(([, v]) => v);
  const colors = PALETTE.slice(0, sorted.length);

  _mini = new Chart(ctx, {
    type: 'doughnut',
    data: { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 0, hoverOffset: 4 }] },
    options: {
      responsive: false, cutout: '74%',
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: c => ` ${formatINR(c.raw)}` } }
      }
    }
  });

  legendEl.innerHTML = sorted.map(([k, v], i) => `
    <div class="legend-item">
      <div class="legend-dot" style="background:${colors[i]}"></div>
      <span class="legend-name">${catLabel(k)}</span>
      <span class="legend-val">${formatINR(v)}</span>
    </div>`).join('');
}

/* ── Bar Chart (Analytics) ─────────────────────────────── */
function renderBarChart(txns, period) {
  const ctx = document.getElementById('barChart');
  if (!ctx) return;
  if (_bar) { _bar.destroy(); _bar = null; }

  const months = getMonths(period);
  const inc    = months.map(m => txns.filter(t => t.type === 'income'  && t.date.startsWith(m)).reduce((s, t) => s + t.amount, 0));
  const exp    = months.map(m => txns.filter(t => t.type === 'expense' && t.date.startsWith(m)).reduce((s, t) => s + t.amount, 0));
  const labels = months.map(m => {
    const [y, mo] = m.split('-');
    return new Date(y, mo - 1).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
  });

  _bar = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'Income',  data: inc, backgroundColor: 'rgba(16,185,129,0.85)', borderRadius: 6, borderSkipped: false },
        { label: 'Expense', data: exp, backgroundColor: 'rgba(239,68,68,0.85)',  borderRadius: 6, borderSkipped: false }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top', labels: { boxWidth: 10, boxHeight: 10, usePointStyle: true, pointStyle: 'circle' } },
        tooltip: { callbacks: { label: c => ` ${c.dataset.label}: ${formatINR(c.raw)}` } }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#9898BB' } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#9898BB', callback: v => shortNum(v) } }
      }
    }
  });
}

/* ── Main Donut (Analytics) ────────────────────────────── */
function renderMainDonut(txns, period) {
  const ctx      = document.getElementById('donutChart');
  const legendEl = document.getElementById('donut-legend');
  if (!ctx) return;
  if (_donut) { _donut.destroy(); _donut = null; }

  const months   = getMonths(period);
  const expenses = txns.filter(t => t.type === 'expense' && months.some(m => t.date.startsWith(m)));
  const map      = byCategory(expenses);
  const sorted   = Object.entries(map).sort((a, b) => b[1] - a[1]);
  const total    = sorted.reduce((s, [, v]) => s + v, 0);

  if (!sorted.length) {
    legendEl.innerHTML = '<div class="legend-empty">No data for this period</div>';
    return;
  }

  const labels = sorted.map(([k]) => catLabel(k));
  const data   = sorted.map(([, v]) => v);
  const colors = PALETTE.slice(0, sorted.length);

  _donut = new Chart(ctx, {
    type: 'doughnut',
    data: { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 0, hoverOffset: 8 }] },
    options: {
      responsive: false, cutout: '68%',
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: c => ` ${formatINR(c.raw)}` } }
      }
    }
  });

  legendEl.innerHTML = sorted.map(([k, v], i) => {
    const pct = total > 0 ? ((v / total) * 100).toFixed(1) : 0;
    return `
      <div class="donut-legend-item">
        <div style="display:flex;align-items:center;gap:8px">
          <div class="legend-dot" style="background:${colors[i]};width:10px;height:10px;flex-shrink:0;border-radius:50%"></div>
          <span>${catLabel(k)}</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px">
          <span class="legend-pct">${pct}%</span>
          <span class="legend-val">${formatINR(v)}</span>
        </div>
      </div>`;
  }).join('');
}

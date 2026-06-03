// chart.js — Pure canvas bar chart (Supply vs Consumption)
// Depends on: LOGS from data.js, sumBy() from app.js
// Called by: drawChart() which is invoked from app.js on init and resize

const CHART_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const CHART_KEYS   = ['2025-01', '2025-02', '2025-03', '2025-04', '2025-05', '2025-06'];

const COLORS = {
  supply:      '#1a6b3c',
  consumption: '#1a4f8a',
  grid:        '#e2e0d8',
  gridBase:    '#c8c5bc',
  label:       '#7a7770',
};

const PAD = { top: 10, right: 16, bottom: 36, left: 52 };

function drawChart() {
  const canvas = document.getElementById('chart');
  const ctx    = canvas.getContext('2d');
  const W      = canvas.offsetWidth;
  const H      = 220;

  canvas.width  = W;
  canvas.height = H;

  const supply  = CHART_KEYS.map(m => sumBy('supply', m));
  const consume = CHART_KEYS.map(m => sumBy('consumption', m));
  const maxVal  = Math.max(...supply, ...consume, 1);

  const chartW  = W - PAD.left - PAD.right;
  const chartH  = H - PAD.top  - PAD.bottom;
  const n       = CHART_MONTHS.length;
  const groupW  = chartW / n;
  const barW    = Math.min(groupW * 0.28, 28);
  const gap     = 4;
  const steps   = 4;

  ctx.clearRect(0, 0, W, H);

  // Grid lines + Y-axis labels
  ctx.textAlign    = 'right';
  ctx.font         = '11px system-ui, sans-serif';
  ctx.fillStyle    = COLORS.label;

  for (let i = 0; i <= steps; i++) {
    const v   = Math.round(maxVal * i / steps);
    const y   = PAD.top + chartH - (chartH * i / steps);
    ctx.strokeStyle = i === 0 ? COLORS.gridBase : COLORS.grid;
    ctx.lineWidth   = 1;
    ctx.beginPath();
    ctx.moveTo(PAD.left, y);
    ctx.lineTo(PAD.left + chartW, y);
    ctx.stroke();
    ctx.fillText(v >= 1000 ? (v / 1000).toFixed(1) + 'k' : v, PAD.left - 6, y + 4);
  }

  // Bars + X-axis labels
  CHART_MONTHS.forEach((label, i) => {
    const cx = PAD.left + groupW * i + groupW / 2;
    const x1 = cx - barW - gap / 2;   // supply bar
    const x2 = cx + gap / 2;           // consumption bar

    const drawBar = (x, val, color) => {
      if (val <= 0) return;
      const bh = Math.max(2, chartH * val / maxVal);
      const by = PAD.top + chartH - bh;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x, by, barW, bh, [3, 3, 0, 0]);
      ctx.fill();
    };

    drawBar(x1, supply[i],  COLORS.supply);
    drawBar(x2, consume[i], COLORS.consumption);

    // Month label
    ctx.fillStyle  = COLORS.label;
    ctx.textAlign  = 'center';
    ctx.font       = '11px system-ui, sans-serif';
    ctx.fillText(label, cx, H - 10);
  });
}

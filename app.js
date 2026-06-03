// app.js — UI logic: metrics, log table, modal, CSV export
// Depends on: LOGS (data.js), drawChart() (chart.js)

// ── Utilities ──────────────────────────────────────────────
const fmt = n => Number(n).toLocaleString('en-NG');

const sumBy = (type, month) =>
  LOGS.filter(l => l.type === type && (!month || l.date.startsWith(month)))
      .reduce((a, l) => a + l.litres, 0);

const now       = new Date();
const thisMonth = now.toISOString().slice(0, 7);
const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString().slice(0, 7);

let filterType = 'all';

// ── Init ───────────────────────────────────────────────────
document.getElementById('today-str').textContent =
  now.toLocaleDateString('en-GB', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });

document.getElementById('m-date').value = now.toISOString().slice(0, 10);

// ── Metrics ────────────────────────────────────────────────
function renderMetrics() {
  const supplyM  = sumBy('supply', thisMonth);
  const consM    = sumBy('consumption', thisMonth);
  const consPrev = sumBy('consumption', prevMonth);
  const totalS   = sumBy('supply');
  const totalC   = sumBy('consumption');
  const balance  = totalS - totalC;
  const diff     = consPrev > 0 ? Math.round((consM - consPrev) / consPrev * 100) : 0;
  const pct      = totalS > 0 ? Math.min(100, Math.round(totalC / totalS * 100)) : 0;

  document.getElementById('metrics').innerHTML = `
    <div class="metric">
      <div class="metric-label">Supply (Jun)</div>
      <div class="metric-value green">${fmt(supplyM)} L</div>
      <div class="metric-sub">Diesel received this month</div>
    </div>
    <div class="metric">
      <div class="metric-label">Consumption (Jun)</div>
      <div class="metric-value accent">${fmt(consM)} L</div>
      <div class="metric-sub">${diff >= 0 ? '▲' : '▼'} ${Math.abs(diff)}% vs May</div>
    </div>
    <div class="metric">
      <div class="metric-label">Net Balance (YTD)</div>
      <div class="metric-value ${balance >= 0 ? 'green' : 'red'}">${balance >= 0 ? '+' : ''}${fmt(balance)} L</div>
      <div class="metric-sub">Total supply minus used</div>
    </div>`;

  document.getElementById('balance-row').innerHTML = `
    <div>
      <div class="balance-label">Overall utilisation</div>
      <div class="balance-val">${pct}%</div>
    </div>
    <div class="track"><div class="fill" style="width:${pct}%"></div></div>
    <div class="bal-stat">
      <div class="lbl">Total supplied</div>
      <div class="val" style="color:var(--green)">${fmt(totalS)} L</div>
    </div>
    <div class="bal-stat">
      <div class="lbl">Total used</div>
      <div class="val" style="color:var(--accent)">${fmt(totalC)} L</div>
    </div>`;

  const box = document.getElementById('alert-box');
  if (consM > supplyM && supplyM > 0) {
    box.innerHTML = `<div class="alert">⚠ Consumption (${fmt(consM)} L) exceeds supply (${fmt(supplyM)} L) this month.</div>`;
  } else if (supplyM === 0) {
    box.innerHTML = `<div class="alert">⚠ No supply logged this month. Add a supply entry to update the balance.</div>`;
  } else {
    box.innerHTML = '';
  }
}

// ── Log Table ──────────────────────────────────────────────
function renderLog() {
  const fgen = document.getElementById('filter-gen').value;
  const rows = LOGS.filter(l =>
    (filterType === 'all' || l.type === filterType) && (!fgen || l.gen === fgen)
  );
  const total = rows.reduce((a, l) => a + l.litres, 0);

  document.getElementById('log-body').innerHTML = rows.map(l => `
    <tr>
      <td class="tabnum">${new Date(l.date).toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' })}</td>
      <td><span class="tag tag-${l.type}">${l.type === 'supply' ? 'Supply' : 'Consumption'}</span></td>
      <td>${l.gen}</td>
      <td class="tabnum">${fmt(l.litres)} L</td>
      <td>${l.officer}</td>
      <td class="muted">${l.note}</td>
    </tr>`).join('');

  document.getElementById('foot-total').textContent = fmt(total) + ' L';
  document.getElementById('foot-count').textContent = rows.length + ' entries';
}

function setFilter(type, el) {
  filterType = type;
  document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  renderLog();
}

// ── Modal ──────────────────────────────────────────────────
function openModal()  { document.getElementById('overlay').classList.add('open'); }
function closeModal() { document.getElementById('overlay').classList.remove('open'); }

document.getElementById('overlay').addEventListener('click', e => {
  if (e.target === document.getElementById('overlay')) closeModal();
});

function submitLog() {
  const date    = document.getElementById('m-date').value;
  const type    = document.getElementById('m-type').value;
  const gen     = document.getElementById('m-gen').value;
  const litres  = parseFloat(document.getElementById('m-litres').value) || 0;
  const officer = document.getElementById('m-officer').value.trim() || '—';
  const note    = document.getElementById('m-note').value.trim();

  if (!date || !litres) { alert('Please enter date and litres.'); return; }

  LOGS.unshift({ date, type, gen, litres, officer, note });
  LOGS.sort((a, b) => b.date.localeCompare(a.date));

  closeModal();
  ['m-litres', 'm-officer', 'm-note'].forEach(id => document.getElementById(id).value = '');

  renderMetrics();
  renderLog();
  drawChart();
}

// ── CSV Export ─────────────────────────────────────────────
function exportCSV() {
  const header = ['Date', 'Type', 'Generator/Tank', 'Litres', 'Officer', 'Note'];
  const rows   = LOGS.map(l => [l.date, l.type, l.gen, l.litres, l.officer, l.note]);
  const csv    = [header, ...rows].map(r => r.map(v => `"${v}"`).join(',')).join('\n');
  const a      = document.createElement('a');
  a.href       = 'data:text/csv;charset=utf-8,\uFEFF' + encodeURIComponent(csv);
  a.download   = 'Diesel_Log_SangoOta.csv';
  a.click();
}

// ── Boot ───────────────────────────────────────────────────
renderMetrics();
renderLog();
window.addEventListener('resize', drawChart);
requestAnimationFrame(drawChart);

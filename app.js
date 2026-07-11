'use strict';

/* ══════════════════════════════════════════════════════════
   CATEGORIES
══════════════════════════════════════════════════════════ */
const CATEGORIES = [
  { id: 'salary',        label: 'Salary',       emoji: '💼' },
  { id: 'freelance',     label: 'Freelance',    emoji: '💻' },
  { id: 'investment',    label: 'Invest',       emoji: '📈' },
  { id: 'food',          label: 'Groceries',    emoji: '🛒' },
  { id: 'dining',        label: 'Dining',       emoji: '🍽️' },
  { id: 'rent',          label: 'Rent',         emoji: '🏠' },
  { id: 'transport',     label: 'Travel',       emoji: '🚗' },
  { id: 'health',        label: 'Health',       emoji: '🏥' },
  { id: 'utilities',     label: 'Bills',        emoji: '⚡' },
  { id: 'entertainment', label: 'Fun',          emoji: '🎮' },
  { id: 'shopping',      label: 'Shopping',     emoji: '🛍️' },
  { id: 'education',     label: 'Education',    emoji: '📚' },
  { id: 'family',        label: 'Family',       emoji: '👨‍👩‍👧' },
  { id: 'subscription',  label: 'Subscriptions',emoji: '📦' },
  { id: 'business',      label: 'Business',     emoji: '🏢' },
  { id: 'other',         label: 'Other',        emoji: '📝' },
];

/* ══════════════════════════════════════════════════════════
   APP STATE
══════════════════════════════════════════════════════════ */
const APP = {
  screen:   'onboarding',
  txns:     [],
  settings: { name: 'Friend', currency: '₹' },
  sheet:    { type: 'expense', category: null, amountStr: '0', editId: null },
  filter:   'all',
  search:   '',
  period:   'month',
  deleteId: null,
};

/* ══════════════════════════════════════════════════════════
   INIT
══════════════════════════════════════════════════════════ */
async function init() {
  try {
    // Load dark-mode pref early to avoid flash
    const dark = await db_get('darkMode');
    if (dark === false) document.body.classList.add('light-mode');

    const onboarded = await db_get('onboarded');
    if (!onboarded) { showScreen('onboarding'); return; }

    const name     = await db_get('name');
    const currency = await db_get('currency');
    if (name)     APP.settings.name     = name;
    if (currency) APP.settings.currency = currency;

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    document.getElementById('bottom-nav').style.display = 'flex';
    showScreen('dashboard');
    buildCategoryGrid();
    await loadDashboard();

  } catch (err) {
    console.error('Init:', err);
    document.getElementById('bottom-nav').style.display = 'flex';
    showScreen('dashboard');
    buildCategoryGrid();
  }
}

/* ══════════════════════════════════════════════════════════
   ONBOARDING
══════════════════════════════════════════════════════════ */
document.querySelectorAll('.currency-opt').forEach(el => {
  el.addEventListener('click', () => {
    document.querySelectorAll('.currency-opt').forEach(e => e.classList.remove('active'));
    el.classList.add('active');
  });
});

document.getElementById('ob-start').addEventListener('click', async () => {
  const nameEl = document.getElementById('ob-name');
  const name   = nameEl.value.trim() || 'Friend';
  const cur    = document.querySelector('.currency-opt.active')?.dataset.currency || '₹';

  await db_set('onboarded', true);
  await db_set('name',      name);
  await db_set('currency',  cur);

  APP.settings.name     = name;
  APP.settings.currency = cur;

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  document.getElementById('bottom-nav').style.display = 'flex';
  buildCategoryGrid();
  showScreen('dashboard');
  await loadDashboard();
});

/* ══════════════════════════════════════════════════════════
   NAVIGATION
══════════════════════════════════════════════════════════ */
function navigate(screen) {
  if (screen === APP.screen) return;
  APP.screen = screen;
  showScreen(screen);

  document.querySelectorAll('.nav-item').forEach(el =>
    el.classList.toggle('active', el.dataset.screen === screen)
  );

  if (screen === 'dashboard')    loadDashboard();
  if (screen === 'transactions') loadTransactionsScreen();
  if (screen === 'analytics')    loadAnalytics();
  if (screen === 'settings')     loadSettingsScreen();
}

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(`screen-${name}`);
  if (el) { el.classList.add('active'); el.scrollTop = 0; }
  APP.screen = name;
}

/* ══════════════════════════════════════════════════════════
   DASHBOARD
══════════════════════════════════════════════════════════ */
async function loadDashboard() {
  APP.txns = await db_getAllTxns();

  const now = new Date();
  const h   = now.getHours();
  const greet = h < 12 ? 'Good morning,' : h < 17 ? 'Good afternoon,' : 'Good evening,';
  document.getElementById('greeting-text').textContent   = greet;
  document.getElementById('user-name-display').textContent = APP.settings.name;
  document.getElementById('user-avatar').textContent     = (APP.settings.name[0] || 'U').toUpperCase();
  document.getElementById('balance-month').textContent   =
    now.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  const ym      = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const monthly = APP.txns.filter(t => t.date.startsWith(ym));
  const income  = monthly.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = monthly.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;

  document.getElementById('total-balance').textContent = formatINR(balance);
  document.getElementById('total-income').textContent  = formatINR(income);
  document.getElementById('total-expense').textContent = formatINR(expense);

  document.querySelector('.balance-card')
    .classList.toggle('negative', balance < 0);

  renderMiniDonut(monthly);
  renderTransactionList('recent-list', APP.txns.slice(0, 5), false);
}

/* ══════════════════════════════════════════════════════════
   TRANSACTIONS SCREEN
══════════════════════════════════════════════════════════ */
async function loadTransactionsScreen() {
  APP.txns = await db_getAllTxns();
  renderFiltered();
}

function renderFiltered() {
  let list = [...APP.txns];
  if (APP.filter !== 'all')  list = list.filter(t => t.type === APP.filter);
  if (APP.search) {
    const q = APP.search.toLowerCase();
    list = list.filter(t =>
      (t.note  || '').toLowerCase().includes(q) ||
      (t.category || '').toLowerCase().includes(q) ||
      String(t.amount).includes(q)
    );
  }
  renderTransactionList('transactions-list-full', list, true);
}

function setFilter(el, filter) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  APP.filter = filter;
  renderFiltered();
}

function filterTransactions() {
  APP.search = document.getElementById('search-input').value;
  renderFiltered();
}

/* ══════════════════════════════════════════════════════════
   RENDER TRANSACTION LIST
══════════════════════════════════════════════════════════ */
function renderTransactionList(id, txns, grouped) {
  const el = document.getElementById(id);
  if (!el) return;

  if (!txns.length) {
    el.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">${APP.search ? '🔍' : '💸'}</div>
        <p>${APP.search ? 'No results found' : 'No transactions yet'}</p>
        ${!APP.search ? '<span>Tap + to add your first one</span>' : ''}
      </div>`;
    return;
  }

  if (grouped) {
    const groups = {};
    txns.forEach(t => {
      const [y, m] = t.date.split('-');
      const key = `${y}-${m}`;
      (groups[key] = groups[key] || []).push(t);
    });

    el.innerHTML = Object.entries(groups).map(([key, items]) => {
      const [y, m] = key.split('-');
      const label  = new Date(y, m - 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
      const mInc   = items.filter(t => t.type === 'income').reduce((s, t)  => s + t.amount, 0);
      const mExp   = items.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      return `
        <div class="month-group">
          <div class="month-header">
            <span class="month-label">${label}</span>
            <div class="month-stats">
              <span class="month-income">+${formatINR(mInc)}</span>
              <span class="month-expense">-${formatINR(mExp)}</span>
            </div>
          </div>
          ${items.map(txnHTML).join('')}
        </div>`;
    }).join('');
  } else {
    el.innerHTML = txns.map(txnHTML).join('');
  }
}

function txnHTML(t) {
  const cat    = CATEGORIES.find(c => c.id === t.category);
  const emoji  = cat?.emoji || '💰';
  const cLabel = cat?.label || t.category;
  const sign   = t.type === 'income' ? '+' : '-';
  const cls    = t.type === 'income' ? 'income-amt' : 'expense-amt';
  const bgClr  = t.type === 'income' ? 'rgba(16,185,129,0.15)' : 'rgba(124,58,237,0.15)';
  const date   = new Date(t.date + 'T00:00:00')
    .toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

  return `
    <div class="txn-item" onclick="toggleActions(${t.id})">
      <div class="txn-icon-wrap" style="background:${bgClr}">
        <span class="txn-emoji">${emoji}</span>
      </div>
      <div class="txn-info">
        <div class="txn-name">${t.note || cLabel}</div>
        <div class="txn-meta">${cLabel} · ${date}</div>
      </div>
      <div class="txn-amount ${cls}">${sign}${formatINR(t.amount)}</div>
    </div>
    <div class="txn-actions" id="ta-${t.id}">
      <button class="act-edit"   onclick="event.stopPropagation();editTxn(${t.id})">✏️ Edit</button>
      <button class="act-delete" onclick="event.stopPropagation();askDelete(${t.id})">🗑️ Delete</button>
    </div>`;
}

function toggleActions(id) {
  const el     = document.getElementById(`ta-${id}`);
  const isOpen = el?.classList.contains('open');
  document.querySelectorAll('.txn-actions.open').forEach(a => a.classList.remove('open'));
  if (!isOpen && el) el.classList.add('open');
}

/* ══════════════════════════════════════════════════════════
   ADD / EDIT SHEET
══════════════════════════════════════════════════════════ */
function openAddSheet(editId = null) {
  APP.sheet.editId = editId;

  if (editId !== null) {
    const t = APP.txns.find(x => x.id === editId);
    if (t) {
      APP.sheet.type      = t.type;
      APP.sheet.category  = t.category;
      APP.sheet.amountStr = String(t.amount);
      document.getElementById('txn-date').value = t.date;
      document.getElementById('txn-note').value = t.note || '';
    }
  } else {
    APP.sheet.type      = 'expense';
    APP.sheet.category  = null;
    APP.sheet.amountStr = '0';
    document.getElementById('txn-date').value =
      new Date().toISOString().split('T')[0];
    document.getElementById('txn-note').value = '';
  }

  syncSheetType();
  syncAmount();
  syncCatGrid();
  document.getElementById('save-btn').textContent =
    editId !== null ? 'Update Transaction' : 'Save Transaction';

  document.getElementById('add-sheet').classList.add('open');
  document.getElementById('sheet-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeAddSheet() {
  document.getElementById('add-sheet').classList.remove('open');
  document.getElementById('sheet-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function setType(type) {
  APP.sheet.type     = type;
  APP.sheet.category = null;
  syncSheetType();
  syncCatGrid();
}

function syncSheetType() {
  const isExp = APP.sheet.type === 'expense';
  document.getElementById('type-expense').classList.toggle('active', isExp);
  document.getElementById('type-income').classList.toggle('active', !isExp);
  document.getElementById('sheet-currency').textContent = APP.settings.currency;
  document.getElementById('add-sheet').classList.toggle('income-mode', !isExp);
}

/* ══════════════════════════════════════════════════════════
   NUMPAD
══════════════════════════════════════════════════════════ */
function numpadInput(v) {
  let s = APP.sheet.amountStr;
  if (v === '.') {
    if (s.includes('.')) return;
    s += '.';
  } else {
    if (s === '0') s = v;
    else if (s.replace('.', '').length >= 9) return;
    else s += v;
  }
  APP.sheet.amountStr = s;
  syncAmount();
}

function numpadDelete() {
  const s = APP.sheet.amountStr;
  APP.sheet.amountStr = s.length > 1 ? s.slice(0, -1) : '0';
  syncAmount();
}

function syncAmount() {
  const el  = document.getElementById('amount-display');
  const len = APP.sheet.amountStr.length;
  el.textContent  = APP.sheet.amountStr;
  el.style.fontSize = len > 8 ? '2rem' : len > 5 ? '2.8rem' : '3.5rem';
}

/* ══════════════════════════════════════════════════════════
   CATEGORY GRID
══════════════════════════════════════════════════════════ */
function buildCategoryGrid() {
  const g = document.getElementById('category-grid');
  if (!g) return;
  g.innerHTML = CATEGORIES.map(c => `
    <button class="cat-btn" data-id="${c.id}" onclick="pickCat('${c.id}')">
      <span class="cat-emoji">${c.emoji}</span>
      <span class="cat-label">${c.label}</span>
    </button>`).join('');
}

function syncCatGrid() {
  document.querySelectorAll('.cat-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.id === APP.sheet.category)
  );
}

function pickCat(id) {
  APP.sheet.category = id;
  syncCatGrid();
}

/* ══════════════════════════════════════════════════════════
   SAVE TRANSACTION
══════════════════════════════════════════════════════════ */
async function saveTransaction() {
  const amount = parseFloat(APP.sheet.amountStr);
  const date   = document.getElementById('txn-date').value;

  if (!amount || amount <= 0)      { showToast('Enter an amount', 'error');   return; }
  if (!APP.sheet.category)         { showToast('Pick a category', 'error');   return; }
  if (!date)                       { showToast('Select a date', 'error');     return; }

  const txn = {
    type:     APP.sheet.type,
    amount,
    category: APP.sheet.category,
    date,
    note:     document.getElementById('txn-note').value.trim(),
  };

  try {
    if (APP.sheet.editId !== null) {
      txn.id = APP.sheet.editId;
      txn.ts = APP.txns.find(t => t.id === APP.sheet.editId)?.ts || Date.now();
      await db_updateTxn(txn);
      showToast('Updated ✓');
    } else {
      await db_addTxn(txn);
      showToast('Saved ✓');
    }
    closeAddSheet();
    if (APP.screen === 'dashboard')    await loadDashboard();
    if (APP.screen === 'transactions') await loadTransactionsScreen();
    if (APP.screen === 'analytics')    await loadAnalytics();
  } catch (e) {
    console.error(e);
    showToast('Error saving', 'error');
  }
}

/* ══════════════════════════════════════════════════════════
   EDIT & DELETE
══════════════════════════════════════════════════════════ */
function editTxn(id) {
  document.querySelectorAll('.txn-actions.open').forEach(a => a.classList.remove('open'));
  openAddSheet(id);
}

function askDelete(id) {
  document.querySelectorAll('.txn-actions.open').forEach(a => a.classList.remove('open'));
  APP.deleteId = id;
  document.getElementById('confirm-modal').classList.add('open');
}

function closeConfirm() {
  document.getElementById('confirm-modal').classList.remove('open');
  APP.deleteId = null;
}

document.getElementById('confirm-delete-btn').addEventListener('click', async () => {
  if (APP.deleteId === null) return;
  try {
    await db_deleteTxn(APP.deleteId);
    showToast('Deleted');
    closeConfirm();
    if (APP.screen === 'dashboard')    await loadDashboard();
    if (APP.screen === 'transactions') await loadTransactionsScreen();
    if (APP.screen === 'analytics')    await loadAnalytics();
  } catch (e) { showToast('Error', 'error'); }
});

/* ══════════════════════════════════════════════════════════
   ANALYTICS
══════════════════════════════════════════════════════════ */
async function loadAnalytics() {
  APP.txns = await db_getAllTxns();
  renderAnalytics();
}

function renderAnalytics() {
  const months   = getMonths(APP.period);
  const filtered = APP.txns.filter(t => months.some(m => t.date.startsWith(m)));
  const income   = filtered.filter(t => t.type === 'income').reduce((s, t)  => s + t.amount, 0);
  const expense  = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  document.getElementById('ana-income').textContent  = formatINR(income);
  document.getElementById('ana-expense').textContent = formatINR(expense);

  setTimeout(() => {
    renderBarChart(APP.txns, APP.period);
    renderMainDonut(APP.txns, APP.period);
  }, 60);

  // Category breakdown
  const expenses = filtered.filter(t => t.type === 'expense');
  const map      = expenses.reduce((a, t) => { a[t.category] = (a[t.category] || 0) + t.amount; return a; }, {});
  const sorted   = Object.entries(map).sort((a, b) => b[1] - a[1]);
  const total    = sorted.reduce((s, [, v]) => s + v, 0);
  const catEl    = document.getElementById('category-breakdown');

  if (!sorted.length) {
    catEl.innerHTML = `<div class="empty-state"><div class="empty-icon">📊</div><p>No data for this period</p></div>`;
    return;
  }

  catEl.innerHTML = sorted.map(([k, v]) => {
    const cat = CATEGORIES.find(c => c.id === k);
    const pct = total > 0 ? ((v / total) * 100).toFixed(1) : 0;
    return `
      <div class="cat-row">
        <div class="cat-row-left">
          <span>${cat?.emoji || '📝'}</span>
          <span class="cat-row-name">${cat?.label || k}</span>
        </div>
        <div class="cat-row-right">
          <div class="cat-bar-wrap"><div class="cat-bar" style="width:${pct}%"></div></div>
          <span class="cat-row-amt">${formatINR(v)}</span>
        </div>
      </div>`;
  }).join('');
}

function setPeriod(el, period) {
  document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  APP.period = period;
  renderAnalytics();
}

/* ══════════════════════════════════════════════════════════
   SETTINGS
══════════════════════════════════════════════════════════ */
async function loadSettingsScreen() {
  const name = await db_get('name')     || '';
  const cur  = await db_get('currency') || '₹';
  const dark = await db_get('darkMode');

  document.getElementById('settings-name').value     = name;
  document.getElementById('settings-currency').value = cur;
  const tog = document.getElementById('dark-mode-toggle');
  tog.checked = (dark !== false);

  document.getElementById('settings-name').oninput = async e => {
    const v = e.target.value.trim();
    if (v) { APP.settings.name = v; await db_set('name', v); }
  };
  document.getElementById('settings-currency').onchange = async e => {
    APP.settings.currency = e.target.value;
    await db_set('currency', e.target.value);
  };
  tog.onchange = async () => {
    document.body.classList.toggle('light-mode', !tog.checked);
    await db_set('darkMode', tog.checked);
  };
}

async function exportCSV() {
  const txns = await db_getAllTxns();
  if (!txns.length) { showToast('Nothing to export', 'error'); return; }
  const hdr  = 'Date,Type,Category,Amount,Note\n';
  const rows = txns.map(t => {
    const cat = CATEGORIES.find(c => c.id === t.category);
    return `${t.date},${t.type},${cat?.label || t.category},${t.amount},"${t.note || ''}"`;
  }).join('\n');
  const a     = document.createElement('a');
  a.href      = URL.createObjectURL(new Blob([hdr + rows], { type: 'text/csv' }));
  a.download  = `paisatrack_${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  showToast('Exported ✓');
}

async function confirmClearData() {
  if (!confirm('Delete ALL transactions? This cannot be undone!')) return;
  await db_clearTxns();
  APP.txns = [];
  showToast('All data cleared');
  navigate('dashboard');
  await loadDashboard();
}

/* ══════════════════════════════════════════════════════════
   UTILITIES
══════════════════════════════════════════════════════════ */
function formatINR(amount) {
  const sym = APP.settings.currency || '₹';
  const abs = Math.abs(amount);
  if (sym === '₹') {
    return sym + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(abs);
  }
  return sym + new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(abs);
}

function getMonths(period) {
  const now   = new Date();
  const count = period === 'month' ? 1 : period === '3months' ? 3 : 12;
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (count - 1 - i), 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  });
}

function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className   = `toast show ${type}`;
  setTimeout(() => t.classList.remove('show'), 2600);
}

/* ══════════════════════════════════════════════════════════
   PWA / BACK BUTTON
══════════════════════════════════════════════════════════ */
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  APP._install = e;
});

window.addEventListener('load', () => history.pushState(null, '', location.href));
window.addEventListener('popstate', () => {
  const s = document.getElementById('add-sheet');
  if (s.classList.contains('open')) {
    closeAddSheet();
    history.pushState(null, '', location.href);
  }
});

/* ══════════════════════════════════════════════════════════
   START
══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', init);

'use strict';

/* ══════════════════════════════════════════════════
   SVG ICON LIBRARY  (Lucide-style, stroke-based)
══════════════════════════════════════════════════ */
const ICONS = {
  salary:        '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
  freelance:     '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="m8 21 4-4 4 4"/><line x1="12" y1="17" x2="12" y2="21"/>',
  investment:    '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  food:          '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  dining:        '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
  rent:          '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  transport:     '<rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  health:        '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  utilities:     '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  entertainment: '<rect x="2" y="6" width="20" height="12" rx="2"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15" cy="12" r="1"/><circle cx="18" cy="12" r="1"/>',
  shopping:      '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  education:     '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 0 3-3h7z"/>',
  family:        '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  subscription:  '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',
  business:      '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><line x1="10" y1="6" x2="14" y2="6"/><line x1="10" y1="10" x2="14" y2="10"/><line x1="10" y1="14" x2="14" y2="14"/>',
  other:         '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  /* UI icons */
  repeat:        '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
  google:        '<path d="M15.545 6.558a9.42 9.42 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.689 7.689 0 0 1 5.352 2.082l-2.284 2.284A4.347 4.347 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.792 4.792 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.702 3.702 0 0 0 1.599-2.431H8v-3.08h7.545z"/>',
  signout:       '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
  trash:         '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  edit:          '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
  budget:        '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  cloud:         '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
};

function svg(id, size = 22) {
  const p = ICONS[id] || ICONS.other;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
}

/* ══════════════════════════════════════════════════
   CATEGORIES
══════════════════════════════════════════════════ */
const CATEGORIES = [
  { id: 'salary',        label: 'Salary',       icon: 'salary'       },
  { id: 'freelance',     label: 'Freelance',    icon: 'freelance'    },
  { id: 'investment',    label: 'Invest',       icon: 'investment'   },
  { id: 'food',          label: 'Groceries',    icon: 'food'         },
  { id: 'dining',        label: 'Dining',       icon: 'dining'       },
  { id: 'rent',          label: 'Rent',         icon: 'rent'         },
  { id: 'transport',     label: 'Travel',       icon: 'transport'    },
  { id: 'health',        label: 'Health',       icon: 'health'       },
  { id: 'utilities',     label: 'Bills',        icon: 'utilities'    },
  { id: 'entertainment', label: 'Fun',          icon: 'entertainment'},
  { id: 'shopping',      label: 'Shopping',     icon: 'shopping'     },
  { id: 'education',     label: 'Education',    icon: 'education'    },
  { id: 'family',        label: 'Family',       icon: 'family'       },
  { id: 'subscription',  label: 'Subscriptions',icon: 'subscription' },
  { id: 'business',      label: 'Business',     icon: 'business'     },
  { id: 'other',         label: 'Other',        icon: 'other'        },
];

/* ══════════════════════════════════════════════════
   APP STATE
══════════════════════════════════════════════════ */
const APP = {
  user:     null,
  screen:   'login',
  txns:     [],
  budgets:  {},
  settings: { currency: '₹' },
  sheet:    { type: 'expense', category: null, amountStr: '0', editId: null, recurring: false },
  filter:   'all',
  search:   '',
  period:   'month',
  deleteId: null,
  budgetCat: null,
};

/* ══════════════════════════════════════════════════
   INIT  — Firebase Auth State
══════════════════════════════════════════════════ */
function init() {
  auth.onAuthStateChanged(async user => {
    if (user) {
      APP.user = user;
      await loadUserData();
      checkRecurring();
      showMainApp();
      await loadDashboard();
    } else {
      APP.user = null;
      showLoginScreen();
    }
  });
}

async function loadUserData() {
  try {
    const [cur, dark] = await Promise.all([
      db_getSetting('currency'),
      db_getSetting('darkMode')
    ]);
    if (cur)       APP.settings.currency = cur;
    if (dark === false) document.body.classList.add('light-mode');
    APP.budgets = await db_getBudgets();
  } catch (e) { console.warn('loadUserData:', e); }
}

/* ══════════════════════════════════════════════════
   AUTH SCREENS
══════════════════════════════════════════════════ */
function showLoginScreen() {
  document.getElementById('bottom-nav').style.display = 'none';
  showScreen('login');
}

function showMainApp() {
  document.getElementById('bottom-nav').style.display = 'flex';
  buildCategoryChips();
  showScreen('dashboard');
  updateNavActive('dashboard');
}

async function handleGoogleLogin() {
  const btn = document.getElementById('google-btn');
  btn.disabled = true;
  btn.innerHTML = `<span class="btn-spinner"></span> Signing in…`;
  await signInGoogle();
  btn.disabled = false;
  btn.innerHTML = `${svg('google', 20)} Continue with Google`;
}

async function handleSignOut() {
  if (!confirm('Sign out karna chahte ho?')) return;
  await signOutUser();
}

/* ══════════════════════════════════════════════════
   NAVIGATION
══════════════════════════════════════════════════ */
function navigate(screen) {
  if (screen === APP.screen) return;
  APP.screen = screen;
  showScreen(screen);
  updateNavActive(screen);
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

function updateNavActive(screen) {
  document.querySelectorAll('.nav-item')
    .forEach(el => el.classList.toggle('active', el.dataset.screen === screen));
}

/* ══════════════════════════════════════════════════
   DASHBOARD
══════════════════════════════════════════════════ */
async function loadDashboard() {
  try {
    APP.txns = await db_getAllTxns();
    const now   = new Date();
    const h     = now.getHours();
    const greet = h < 12 ? 'Good morning,' : h < 17 ? 'Good afternoon,' : 'Good evening,';
    const firstName = (APP.user?.displayName || 'Friend').split(' ')[0];

    document.getElementById('greeting-text').textContent    = greet;
    document.getElementById('user-name-display').textContent = firstName;
    document.getElementById('user-avatar').textContent      = firstName[0].toUpperCase();
    document.getElementById('balance-month').textContent    =
      now.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

    const ym      = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const monthly = APP.txns.filter(t => t.date.startsWith(ym));
    const income  = monthly.filter(t => t.type === 'income').reduce((s, t)  => s + t.amount, 0);
    const expense = monthly.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance = income - expense;

    document.getElementById('total-balance').textContent = formatINR(balance);
    document.getElementById('total-income').textContent  = formatINR(income);
    document.getElementById('total-expense').textContent = formatINR(expense);
    document.querySelector('.balance-card').classList.toggle('negative', balance < 0);

    renderMiniDonut(monthly);
    renderTxnList('recent-list', APP.txns.slice(0, 5), false);
  } catch (e) { console.error('loadDashboard:', e); }
}

/* ══════════════════════════════════════════════════
   TRANSACTIONS SCREEN
══════════════════════════════════════════════════ */
async function loadTransactionsScreen() {
  try {
    APP.txns = await db_getAllTxns();
    renderFiltered();
  } catch (e) { console.error('loadTransactions:', e); }
}

function renderFiltered() {
  let list = [...APP.txns];
  if (APP.filter !== 'all')  list = list.filter(t => t.type === APP.filter);
  if (APP.search) {
    const q = APP.search.toLowerCase();
    list = list.filter(t =>
      (t.note || '').toLowerCase().includes(q) ||
      (t.category || '').toLowerCase().includes(q) ||
      String(t.amount).includes(q)
    );
  }
  renderTxnList('transactions-list-full', list, true);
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

/* ══════════════════════════════════════════════════
   RENDER TRANSACTION LIST
══════════════════════════════════════════════════ */
function renderTxnList(id, txns, grouped) {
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
      const k = `${y}-${m}`;
      (groups[k] = groups[k] || []).push(t);
    });
    el.innerHTML = Object.entries(groups).map(([key, items]) => {
      const [y, m] = key.split('-');
      const label  = new Date(y, m - 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
      const mInc   = items.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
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
  const cat   = CATEGORIES.find(c => c.id === t.category);
  const cIcon = cat?.icon || 'other';
  const clbl  = cat?.label || t.category;
  const sign  = t.type === 'income' ? '+' : '-';
  const cls   = t.type === 'income' ? 'income-amt' : 'expense-amt';
  const bg    = t.type === 'income' ? 'rgba(16,185,129,0.12)' : 'rgba(124,58,237,0.12)';
  const sc    = t.type === 'income' ? 'var(--income)' : 'var(--primary-lt)';
  const date  = new Date(t.date + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  const recur = t.isRecurring ? `<span class="recurring-badge">${svg('repeat', 11)}</span>` : '';

  return `
    <div class="txn-item" onclick="toggleActions('${t.id}')">
      <div class="txn-icon" style="background:${bg};color:${sc}">${svg(cIcon, 20)}</div>
      <div class="txn-info">
        <div class="txn-name">${t.note || clbl} ${recur}</div>
        <div class="txn-meta">${clbl} · ${date}</div>
      </div>
      <div class="txn-amount ${cls}">${sign}${formatINR(t.amount)}</div>
    </div>
    <div class="txn-actions" id="ta-${t.id}">
      <button class="act-btn act-edit" onclick="event.stopPropagation();editTxn('${t.id}')">
        ${svg('edit', 15)} Edit
      </button>
      <button class="act-btn act-del" onclick="event.stopPropagation();askDelete('${t.id}')">
        ${svg('trash', 15)} Delete
      </button>
    </div>`;
}

function toggleActions(id) {
  const el     = document.getElementById(`ta-${id}`);
  const isOpen = el?.classList.contains('open');
  document.querySelectorAll('.txn-actions.open').forEach(a => a.classList.remove('open'));
  if (!isOpen && el) el.classList.add('open');
}

/* ══════════════════════════════════════════════════
   ADD / EDIT SHEET
══════════════════════════════════════════════════ */
function openAddSheet(editId = null) {
  APP.sheet.editId = editId;

  if (editId) {
    const t = APP.txns.find(x => x.id === editId);
    if (t) {
      APP.sheet.type      = t.type;
      APP.sheet.category  = t.category;
      APP.sheet.amountStr = String(t.amount);
      APP.sheet.recurring = t.isRecurring || false;
      document.getElementById('txn-date').value      = t.date;
      document.getElementById('txn-note').value      = t.note || '';
      document.getElementById('txn-recurring').checked = APP.sheet.recurring;
    }
  } else {
    APP.sheet.type      = 'expense';
    APP.sheet.category  = null;
    APP.sheet.amountStr = '0';
    APP.sheet.recurring = false;
    document.getElementById('txn-date').value         = new Date().toISOString().split('T')[0];
    document.getElementById('txn-note').value         = '';
    document.getElementById('txn-recurring').checked  = false;
  }

  syncSheetType();
  syncAmount();
  syncChips();
  document.getElementById('save-btn').textContent = editId ? 'Update Transaction' : 'Save Transaction';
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
  syncChips();
}

function syncSheetType() {
  const isExp = APP.sheet.type === 'expense';
  document.getElementById('type-expense').classList.toggle('active', isExp);
  document.getElementById('type-income').classList.toggle('active', !isExp);
  document.getElementById('sheet-currency').textContent = APP.settings.currency;
  document.getElementById('add-sheet').classList.toggle('income-mode', !isExp);
}

/* ══════════════════════════════════════════════════
   NUMPAD
══════════════════════════════════════════════════ */
function numpadInput(v) {
  let s = APP.sheet.amountStr;
  if (v === '.') { if (s.includes('.')) return; s += '.'; }
  else if (s === '0') s = v;
  else if (s.replace('.', '').length >= 9) return;
  else s += v;
  APP.sheet.amountStr = s;
  syncAmount();
}

function numpadDelete() {
  APP.sheet.amountStr = APP.sheet.amountStr.length > 1
    ? APP.sheet.amountStr.slice(0, -1) : '0';
  syncAmount();
}

function syncAmount() {
  const el = document.getElementById('amount-display');
  const len = APP.sheet.amountStr.length;
  el.textContent    = APP.sheet.amountStr;
  el.style.fontSize = len > 8 ? '1.9rem' : len > 5 ? '2.6rem' : '3.2rem';
}

/* ══════════════════════════════════════════════════
   CATEGORY CHIPS (horizontal scroll)
══════════════════════════════════════════════════ */
function buildCategoryChips() {
  const wrap = document.getElementById('cat-chips');
  if (!wrap) return;
  wrap.innerHTML = CATEGORIES.map(c => `
    <button class="cat-chip" data-id="${c.id}" onclick="pickCat('${c.id}')">
      ${svg(c.icon, 22)}
      <span class="cat-chip-lbl">${c.label}</span>
    </button>`).join('');
}

function syncChips() {
  document.querySelectorAll('.cat-chip').forEach(b =>
    b.classList.toggle('active', b.dataset.id === APP.sheet.category)
  );
  const cat = CATEGORIES.find(c => c.id === APP.sheet.category);
  const lbl = document.getElementById('selected-cat-lbl');
  if (lbl) lbl.textContent = cat ? cat.label : 'Select a category';
}

function pickCat(id) {
  APP.sheet.category = id;
  syncChips();
}

/* ══════════════════════════════════════════════════
   SAVE / UPDATE TRANSACTION
══════════════════════════════════════════════════ */
async function saveTransaction() {
  const amount = parseFloat(APP.sheet.amountStr);
  const date   = document.getElementById('txn-date').value;
  if (!amount || amount <= 0) { showToast('Enter an amount', 'error');  return; }
  if (!APP.sheet.category)    { showToast('Pick a category', 'error'); return; }
  if (!date)                  { showToast('Select a date', 'error');   return; }

  const recurring = document.getElementById('txn-recurring').checked;
  const txn = {
    type:       APP.sheet.type,
    amount,
    category:   APP.sheet.category,
    date,
    note:       document.getElementById('txn-note').value.trim(),
    isRecurring: recurring,
  };

  try {
    if (APP.sheet.editId) {
      await db_updateTxn(APP.sheet.editId, { ...txn, ts: Date.now() });
      showToast('Updated ✓');
    } else {
      const newId = await db_addTxn(txn);
      // Save recurring pattern
      if (recurring) {
        const dayOfMonth = parseInt(date.split('-')[2]);
        await db_addRecurring({
          type:       txn.type,
          amount,
          category:   txn.category,
          note:       txn.note,
          dayOfMonth,
          lastRun:    date.substring(0, 7),
          txnId:      newId,
        });
      }
      showToast('Saved ✓');
    }
    closeAddSheet();
    await refreshCurrentScreen();
  } catch (e) {
    console.error(e);
    showToast('Error saving', 'error');
  }
}

/* ══════════════════════════════════════════════════
   RECURRING TRANSACTIONS
══════════════════════════════════════════════════ */
async function checkRecurring() {
  try {
    const recurring = await db_getRecurring();
    if (!recurring.length) return;

    const now      = new Date();
    const thisYM   = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const today    = now.getDate();
    let   created  = 0;

    for (const r of recurring) {
      if (r.lastRun === thisYM) continue;           // Already done this month
      if (today < r.dayOfMonth) continue;            // Not yet time
      const mm  = String(r.dayOfMonth).padStart(2, '0');
      await db_addTxn({
        type:        r.type,
        amount:      r.amount,
        category:    r.category,
        note:        r.note,
        date:        `${thisYM}-${mm}`,
        isRecurring: true,
        recurringId: r.id,
      });
      await db_updateRecurring(r.id, { lastRun: thisYM });
      created++;
    }
    if (created > 0) showToast(`${created} recurring txn auto-added ✓`);
  } catch (e) { console.warn('checkRecurring:', e); }
}

async function loadRecurringList() {
  const wrap = document.getElementById('recurring-list');
  if (!wrap) return;
  try {
    const list = await db_getRecurring();
    if (!list.length) {
      wrap.innerHTML = '<p class="rec-empty">No recurring transactions set.<br>Add one by ticking "Repeat monthly" when saving.</p>';
      return;
    }
    wrap.innerHTML = list.map(r => {
      const cat = CATEGORIES.find(c => c.id === r.category);
      return `
        <div class="rec-item">
          <div class="rec-icon">${svg(cat?.icon || 'other', 20)}</div>
          <div class="rec-info">
            <div class="rec-name">${r.note || cat?.label || r.category}</div>
            <div class="rec-meta">Every month · Day ${r.dayOfMonth} · ${formatINR(r.amount)}</div>
          </div>
          <button class="rec-del" onclick="deleteRecurring('${r.id}')">${svg('trash', 16)}</button>
        </div>`;
    }).join('');
  } catch (e) { wrap.innerHTML = '<p class="rec-empty">Could not load.</p>'; }
}

async function deleteRecurring(id) {
  if (!confirm('Remove this recurring transaction?')) return;
  await db_deleteRecurring(id);
  showToast('Removed');
  loadRecurringList();
}

/* ══════════════════════════════════════════════════
   EDIT & DELETE
══════════════════════════════════════════════════ */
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
  if (!APP.deleteId) return;
  try {
    await db_deleteTxn(APP.deleteId);
    showToast('Deleted');
    closeConfirm();
    await refreshCurrentScreen();
  } catch (e) { showToast('Error', 'error'); }
});

/* ══════════════════════════════════════════════════
   ANALYTICS
══════════════════════════════════════════════════ */
async function loadAnalytics() {
  try {
    APP.txns    = await db_getAllTxns();
    APP.budgets = await db_getBudgets();
    renderAnalytics();
  } catch (e) { console.error('loadAnalytics:', e); }
}

function renderAnalytics() {
  const months   = periodMonths(APP.period);
  const filtered = APP.txns.filter(t => months.some(m => t.date.startsWith(m)));
  const income   = filtered.filter(t => t.type === 'income').reduce((s, t)  => s + t.amount, 0);
  const expense  = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  document.getElementById('ana-income').textContent  = formatINR(income);
  document.getElementById('ana-expense').textContent = formatINR(expense);

  setTimeout(() => {
    renderBarChart(APP.txns, APP.period);
    renderMainDonut(APP.txns, APP.period);
  }, 60);

  /* Category breakdown */
  const expenses = filtered.filter(t => t.type === 'expense');
  const catMap   = expenses.reduce((a, t) => { a[t.category] = (a[t.category] || 0) + t.amount; return a; }, {});
  const sorted   = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
  const total    = sorted.reduce((s, [, v]) => s + v, 0);

  document.getElementById('category-breakdown').innerHTML = !sorted.length
    ? `<div class="empty-state"><div class="empty-icon">📊</div><p>No data for this period</p></div>`
    : sorted.map(([k, v]) => {
        const cat = CATEGORIES.find(c => c.id === k);
        const pct = total > 0 ? ((v / total) * 100).toFixed(1) : 0;
        return `
          <div class="cat-row">
            <div class="cat-row-left">
              <div class="cat-row-icon">${svg(cat?.icon || 'other', 18)}</div>
              <span class="cat-row-name">${cat?.label || k}</span>
            </div>
            <div class="cat-row-right">
              <div class="cat-bar-wrap"><div class="cat-bar" style="width:${pct}%"></div></div>
              <span class="cat-row-amt">${formatINR(v)}</span>
            </div>
          </div>`;
      }).join('');

  /* Budget section */
  renderBudgets(expenses, catMap);
}

function setPeriod(el, period) {
  document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  APP.period = period;
  renderAnalytics();
}

/* ══════════════════════════════════════════════════
   BUDGETS
══════════════════════════════════════════════════ */
function renderBudgets(expenses, catSpend) {
  const wrap = document.getElementById('budget-section');
  if (!wrap) return;

  const hasBudgets = Object.keys(APP.budgets).length > 0;
  const rows = CATEGORIES.filter(c => APP.budgets[c.id] || catSpend[c.id]).map(c => {
    const spent  = catSpend[c.id] || 0;
    const limit  = APP.budgets[c.id] || 0;
    const pct    = limit > 0 ? Math.min((spent / limit) * 100, 100).toFixed(0) : 0;
    const color  = pct >= 100 ? 'var(--expense)' : pct >= 80 ? '#F59E0B' : 'var(--income)';
    return `
      <div class="budget-row" onclick="openBudgetModal('${c.id}')">
        <div class="budget-row-left">
          <div class="budget-row-icon">${svg(c.icon, 18)}</div>
          <span class="budget-row-name">${c.label}</span>
        </div>
        <div class="budget-row-right">
          ${limit > 0 ? `
            <div class="budget-bar-wrap">
              <div class="budget-bar" style="width:${pct}%;background:${color}"></div>
            </div>
            <span class="budget-amt">${formatINR(spent)} / ${formatINR(limit)}</span>
            ${pct >= 80 ? `<span class="budget-warn">⚠️</span>` : ''}
          ` : `<span class="budget-set-lbl">Set budget</span>`}
        </div>
      </div>`;
  });

  wrap.innerHTML = `
    <div class="sec-hdr" style="margin-top:6px">
      <span class="sec-title">Monthly Budgets</span>
      <button class="sec-link" onclick="openBudgetModal(null)">+ Add</button>
    </div>
    ${!rows.length
      ? `<div class="budget-hint">Tap any category below to set a budget limit</div>`
      : rows.join('')}
    ${!hasBudgets ? `<button class="budget-setup-btn" onclick="openBudgetModal(null)">Set Up Budgets</button>` : ''}`;
}

function openBudgetModal(catId) {
  const modal = document.getElementById('budget-modal');
  const sel   = document.getElementById('budget-cat-select');
  const inp   = document.getElementById('budget-limit-input');

  /* Populate category dropdown */
  sel.innerHTML = CATEGORIES.map(c =>
    `<option value="${c.id}" ${c.id === catId ? 'selected' : ''}>${c.label}</option>`
  ).join('');

  /* Pre-fill current limit if any */
  if (catId && APP.budgets[catId]) {
    inp.value = APP.budgets[catId];
  } else {
    inp.value = '';
  }

  APP.budgetCat = catId;
  modal.classList.add('open');
  setTimeout(() => inp.focus(), 100);
}

function closeBudgetModal() {
  document.getElementById('budget-modal').classList.remove('open');
  APP.budgetCat = null;
}

async function saveBudgetLimit() {
  const catId = document.getElementById('budget-cat-select').value;
  const limit = parseFloat(document.getElementById('budget-limit-input').value);
  if (!catId) { showToast('Select a category', 'error'); return; }
  try {
    await db_setBudget(catId, limit || 0);
    APP.budgets = await db_getBudgets();
    showToast(limit ? 'Budget saved ✓' : 'Budget removed');
    closeBudgetModal();
    renderAnalytics();
  } catch (e) { showToast('Error saving budget', 'error'); }
}

/* ══════════════════════════════════════════════════
   SETTINGS
══════════════════════════════════════════════════ */
async function loadSettingsScreen() {
  try {
    const cur  = await db_getSetting('currency') || '₹';
    const dark = await db_getSetting('darkMode');

    document.getElementById('settings-name').value     = APP.user?.displayName || '';
    document.getElementById('settings-email').textContent = APP.user?.email || '';
    document.getElementById('settings-currency').value = cur;
    const tog = document.getElementById('dark-mode-toggle');
    tog.checked = dark !== false;

    document.getElementById('settings-currency').onchange = async e => {
      APP.settings.currency = e.target.value;
      await db_setSetting('currency', e.target.value);
    };
    tog.onchange = async () => {
      document.body.classList.toggle('light-mode', !tog.checked);
      await db_setSetting('darkMode', tog.checked);
    };

    loadRecurringList();
  } catch (e) { console.warn('loadSettings:', e); }
}

async function exportCSV() {
  const txns = await db_getAllTxns();
  if (!txns.length) { showToast('Nothing to export', 'error'); return; }
  const hdr  = 'Date,Type,Category,Amount,Note\n';
  const rows = txns.map(t => {
    const cat = CATEGORIES.find(c => c.id === t.category);
    return `${t.date},${t.type},${cat?.label || t.category},${t.amount},"${t.note || ''}"`;
  }).join('\n');
  const a    = document.createElement('a');
  a.href     = URL.createObjectURL(new Blob([hdr + rows], { type: 'text/csv' }));
  a.download = `paisatrack_${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  showToast('Exported ✓');
}

async function confirmClearData() {
  if (!confirm('Delete ALL transactions? This cannot be undone!')) return;
  await db_clearTxns();
  APP.txns = [];
  showToast('All data cleared');
  navigate('dashboard');
}

/* ══════════════════════════════════════════════════
   UTILITIES
══════════════════════════════════════════════════ */
function formatINR(amount) {
  const sym = APP.settings.currency || '₹';
  const abs = Math.abs(amount);
  if (sym === '₹') return sym + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(abs);
  return sym + new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(abs);
}

function periodMonths(period) {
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

async function refreshCurrentScreen() {
  if (APP.screen === 'dashboard')    await loadDashboard();
  if (APP.screen === 'transactions') await loadTransactionsScreen();
  if (APP.screen === 'analytics')    await loadAnalytics();
}

/* ══════════════════════════════════════════════════
   BACK BUTTON  (Android)
══════════════════════════════════════════════════ */
window.addEventListener('load', () => history.pushState(null, '', location.href));
window.addEventListener('popstate', () => {
  const sheet = document.getElementById('add-sheet');
  const bModal = document.getElementById('budget-modal');
  const cModal = document.getElementById('confirm-modal');
  if (sheet.classList.contains('open'))  { closeAddSheet();    history.pushState(null, '', location.href); }
  else if (bModal.classList.contains('open')) { closeBudgetModal(); history.pushState(null, '', location.href); }
  else if (cModal.classList.contains('open')) { closeConfirm();     history.pushState(null, '', location.href); }
});

/* ══════════════════════════════════════════════════
   START
══════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', init);

import { getBudget } from './storage.js';

export const CATEGORY_ICONS = {
  Food: '🍔', Travel: '✈️', Shopping: '🛍️', Health: '💊',
  Entertainment: '🎮', Education: '📚', Housing: '🏠', Other: '📦'
};

export function formatCurrency(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}

export function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function getThisMonthExpenses(expenses) {
  const now = new Date();
  return expenses.filter(e => {
    const d = new Date(e.date + 'T00:00:00');
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
}

export function updateSummary(expenses) {
  const now        = new Date();
  const budget     = getBudget().monthly || 0;
  const thisMonth  = getThisMonthExpenses(expenses);
  const total      = thisMonth.reduce((s, e) => s + Number(e.amount), 0);
  const savings    = Math.max(budget - total, 0);
  const pct        = budget > 0 ? Math.min(Math.round((total / budget) * 100), 100) : 0;
  const todayKey   = now.toISOString().slice(0, 10);
  const today      = thisMonth.filter(e => e.date === todayKey).length;
  const daysInMonth= new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const daysLeft   = daysInMonth - now.getDate();
  const daysPassed = now.getDate();
  const avgPerDay  = daysPassed > 0 ? Math.round(total / daysPassed) : 0;
  const monthName  = now.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  setText('currentMonth',    monthName);
  setText('totalSpent',      formatCurrency(total));
  setText('txnCount',        `${thisMonth.length} transactions this month`);
  setText('budgetUsedBadge', budget > 0 ? `${pct}% of budget used` : 'No budget set');
  setStyle('budgetProgress', 'width', pct + '%');

  setText('monthlyBudget',  formatCurrency(budget));
  setText('budgetRemaining', budget > 0 ? `${formatCurrency(savings)} remaining` : 'Tap "Set Budget" above');
  setText('savingsAmount',   formatCurrency(savings));
  setText('savingsPct',      budget > 0 ? `${100 - pct}% of budget` : '—');
  setText('txnTotal',        String(expenses.length));
  setText('todayTxn',        `+${today} today`);

  setText('avgPerDay',  formatCurrency(avgPerDay));
  setText('catCount',   String([...new Set(thisMonth.map(e => e.category))].length));
  setText('budgetPct',  pct + '%');
  setText('daysLeft',   String(daysLeft));

  setText('ringSpent',  formatCurrency(total));
  setText('ringLeft',   formatCurrency(savings));
  setText('ringBudget', formatCurrency(budget));
}

export function renderExpenses(expenses, filter = 'All', search = '') {
  const list  = document.getElementById('expenseList');
  const empty = document.getElementById('emptyState');

  let filtered = [...expenses];
  if (filter !== 'All') filtered = filtered.filter(e => e.category === filter);
  if (search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(e =>
      e.title.toLowerCase().includes(q) || e.category.toLowerCase().includes(q)
    );
  }

  if (filtered.length === 0) {
    list.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  list.innerHTML = filtered.map(e => `
    <div class="exp-row" data-id="${e.id}">
      <div class="exp-ico">${CATEGORY_ICONS[e.category] || '📦'}</div>
      <div class="exp-body">
        <div class="exp-name">${escapeHtml(e.title)}</div>
        <div class="exp-meta">${CATEGORY_ICONS[e.category] || '📦'} ${e.category} &nbsp;·&nbsp; ${formatDate(e.date)}</div>
      </div>
      <div class="exp-right">
        <div class="exp-amt">−${formatCurrency(e.amount)}</div>
        <div class="exp-date">${formatDate(e.date)}</div>
      </div>
      <div class="exp-actions">
        <div class="act-btn edit-btn" data-id="${e.id}" title="Edit">✏️</div>
        <div class="act-btn del-btn"  data-id="${e.id}" title="Delete">🗑️</div>
      </div>
    </div>
  `).join('');
}

export function renderCategories(expenses) {
  const thisMonth = getThisMonthExpenses(expenses);
  const total     = thisMonth.reduce((s, e) => s + Number(e.amount), 0);
  const groups    = {};
  thisMonth.forEach(e => { groups[e.category] = (groups[e.category] || 0) + Number(e.amount); });
  const sorted = Object.entries(groups).sort((a, b) => b[1] - a[1]);

  const el = document.getElementById('categoryList');
  if (sorted.length === 0) {
    el.innerHTML = '<p style="color:var(--text-muted);font-size:12px;padding:12px 0">No expenses this month.</p>';
    return;
  }

  el.innerHTML = sorted.map(([cat, amt]) => {
    const pct = total > 0 ? Math.round((amt / total) * 100) : 0;
    return `
      <div class="cat-row">
        <div class="cat-ico">${CATEGORY_ICONS[cat] || '📦'}</div>
        <div class="cat-info">
          <div class="cat-name">${cat}</div>
          <div class="cat-bar-track"><div class="cat-bar-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="cat-amt">${formatCurrency(amt)}</div>
      </div>
    `;
  }).join('');
}

// ── helpers ──
function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}
function setStyle(id, prop, val) {
  const el = document.getElementById(id);
  if (el) el.style[prop] = val;
}
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

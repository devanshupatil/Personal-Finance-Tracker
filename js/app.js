import { getExpenses, addExpense, updateExpense, deleteExpense, getBudget, saveBudget, generateId } from './storage.js';
import { updateSummary, renderExpenses, renderCategories, getThisMonthExpenses, formatCurrency } from './ui.js';
import { renderBarChart, renderDoughnutChart, updateChartTheme } from './charts.js';

// ── state ──
let activeFilter = 'All';
let activeRange  = 'week';
let searchQuery  = '';

// ── full refresh ──
function refresh() {
  const expenses = getExpenses();
  const budget   = getBudget();
  updateSummary(expenses);
  renderExpenses(expenses, activeFilter, searchQuery);
  renderCategories(expenses);
  renderBarChart(expenses, activeRange);
  const monthTotal = getThisMonthExpenses(expenses).reduce((s, e) => s + Number(e.amount), 0);
  renderDoughnutChart(monthTotal, budget.monthly);
}

// ── EXPENSE FORM ──
const form       = document.getElementById('expenseForm');
const titleInput = document.getElementById('expTitle');
const amtInput   = document.getElementById('expAmount');
const catInput   = document.getElementById('expCategory');
const dateInput  = document.getElementById('expDate');
const editIdInp  = document.getElementById('editId');
const submitBtn  = document.getElementById('submitBtn');
const cancelBtn  = document.getElementById('cancelEdit');
const formTitle  = document.getElementById('formTitle');

dateInput.value = new Date().toISOString().slice(0, 10);

form.addEventListener('submit', e => {
  e.preventDefault();
  const expense = {
    id:       editIdInp.value || generateId(),
    title:    titleInput.value.trim(),
    amount:   Number(amtInput.value),
    category: catInput.value || 'Other',
    date:     dateInput.value,
  };
  if (editIdInp.value) {
    updateExpense(editIdInp.value, expense);
  } else {
    addExpense(expense);
  }
  resetForm();
  refresh();
});

function resetForm() {
  form.reset();
  editIdInp.value      = '';
  submitBtn.textContent = 'Add Expense →';
  cancelBtn.style.display = 'none';
  formTitle.textContent   = 'Add New Expense';
  dateInput.value = new Date().toISOString().slice(0, 10);
}

cancelBtn.addEventListener('click', resetForm);

// ── EDIT & DELETE (event delegation) ──
document.getElementById('expenseList').addEventListener('click', e => {
  const delBtn  = e.target.closest('.del-btn');
  const editBtn = e.target.closest('.edit-btn');

  if (delBtn) {
    const id = delBtn.dataset.id;
    if (confirm('Delete this expense?')) {
      deleteExpense(id);
      refresh();
    }
  }

  if (editBtn) {
    const id  = editBtn.dataset.id;
    const exp = getExpenses().find(ex => ex.id === id);
    if (!exp) return;
    titleInput.value        = exp.title;
    amtInput.value          = exp.amount;
    catInput.value          = exp.category;
    dateInput.value         = exp.date;
    editIdInp.value         = exp.id;
    submitBtn.textContent   = 'Update Expense →';
    cancelBtn.style.display = 'block';
    formTitle.textContent   = 'Edit Expense';
    titleInput.focus();
    document.querySelector('.add-panel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});

// ── FILTER CHIPS ──
document.getElementById('filterChips').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  activeFilter = chip.dataset.cat;
  renderExpenses(getExpenses(), activeFilter, searchQuery);
});

// ── SEARCH ──
document.getElementById('searchInput').addEventListener('input', e => {
  searchQuery = e.target.value;
  renderExpenses(getExpenses(), activeFilter, searchQuery);
});

// ── CHART TABS ──
document.querySelector('.chart-tabs').addEventListener('click', e => {
  const tab = e.target.closest('.tab');
  if (!tab) return;
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  activeRange = tab.dataset.range;
  renderBarChart(getExpenses(), activeRange);
});

// ── BUDGET MODAL ──
const budgetModal = document.getElementById('budgetModal');
const budgetInput = document.getElementById('budgetInput');

document.getElementById('openBudgetModal').addEventListener('click', () => {
  const current = getBudget().monthly;
  budgetInput.value = current > 0 ? current : '';
  budgetModal.classList.add('open');
  budgetInput.focus();
});
document.getElementById('closeBudgetModal').addEventListener('click', () => {
  budgetModal.classList.remove('open');
});
budgetModal.addEventListener('click', e => {
  if (e.target === budgetModal) budgetModal.classList.remove('open');
});
document.getElementById('saveBudgetBtn').addEventListener('click', () => {
  const val = Number(budgetInput.value);
  if (val > 0) {
    saveBudget({ monthly: val });
    refresh();
    budgetModal.classList.remove('open');
  }
});
budgetInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('saveBudgetBtn').click();
});

// ── DARK / LIGHT THEME ──
const themeToggle = document.getElementById('themeToggle');
const html        = document.documentElement;

function applyTheme(theme) {
  html.dataset.theme = theme;
  themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
  updateChartTheme(theme === 'dark');
  localStorage.setItem('ft_theme', theme);
}

themeToggle.addEventListener('click', () => {
  const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  refresh();
});

// ── CSV EXPORT ──
document.getElementById('exportCsv').addEventListener('click', () => {
  const expenses = getExpenses();
  if (expenses.length === 0) { alert('No expenses to export.'); return; }
  const header = 'Title,Amount,Category,Date';
  const rows   = expenses.map(e =>
    `"${String(e.title).replace(/"/g, '""')}",${e.amount},${e.category},${e.date}`
  );
  const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv' });
  const url  = URL.createObjectURL(blob);
  const a    = Object.assign(document.createElement('a'), {
    href: url, download: 'fintrack-expenses.csv'
  });
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

// ── SEED DEMO DATA ──
function seedDemoData() {
  if (getExpenses().length > 0) return;
  const now = new Date();
  const d   = offset => {
    const x = new Date(now); x.setDate(x.getDate() - offset);
    return x.toISOString().slice(0, 10);
  };
  [
    { title: 'Groceries — DMart',          amount: 1200, category: 'Food',          date: d(0) },
    { title: 'IndiGo — Mumbai Flight',     amount: 3500, category: 'Travel',        date: d(1) },
    { title: 'Amazon — Wireless Earbuds',  amount: 2800, category: 'Shopping',      date: d(2) },
    { title: 'Café Coffee Day',            amount:  320, category: 'Food',          date: d(3) },
    { title: 'Netflix Subscription',       amount:  649, category: 'Entertainment', date: d(4) },
    { title: 'Apollo Pharmacy',            amount:  450, category: 'Health',        date: d(5) },
    { title: 'Uber — Office commute',      amount:  280, category: 'Travel',        date: d(6) },
    { title: 'Swiggy — Dinner',            amount:  540, category: 'Food',          date: d(7) },
    { title: 'Books — Flipkart',           amount:  899, category: 'Education',     date: d(8) },
    { title: 'Electricity Bill',           amount: 1800, category: 'Housing',       date: d(9) },
  ].forEach(e => addExpense({ ...e, id: generateId() }));
  saveBudget({ monthly: 50000 });
}

// ── BOOT ──
const savedTheme = localStorage.getItem('ft_theme') || 'dark';
applyTheme(savedTheme);
seedDemoData();
refresh();

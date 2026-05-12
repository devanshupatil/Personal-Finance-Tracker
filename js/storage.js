const EXPENSES_KEY = 'ft_expenses';
const BUDGET_KEY   = 'ft_budget';

export function getExpenses() {
  return JSON.parse(localStorage.getItem(EXPENSES_KEY) || '[]');
}

export function saveExpenses(expenses) {
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
}

export function addExpense(expense) {
  const expenses = getExpenses();
  expenses.unshift(expense);
  saveExpenses(expenses);
}

export function updateExpense(id, updated) {
  const expenses = getExpenses().map(e => e.id === id ? { ...e, ...updated } : e);
  saveExpenses(expenses);
}

export function deleteExpense(id) {
  saveExpenses(getExpenses().filter(e => e.id !== id));
}

export function getBudget() {
  return JSON.parse(localStorage.getItem(BUDGET_KEY) || '{"monthly":0}');
}

export function saveBudget(budget) {
  localStorage.setItem(BUDGET_KEY, JSON.stringify(budget));
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

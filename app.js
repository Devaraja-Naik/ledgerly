const initialTransactions = [
  { description: 'Whole Foods Market', category: 'Food & dining', date: 'Today', amount: 84.25, icon: '⌁', tone: 'food-bg', type: 'expense' },
  { description: 'Monthly salary', category: 'Income', date: 'Aug 22, 2026', amount: 6500, icon: '↗', tone: 'travel-bg', type: 'income' },
  { description: 'City electric bill', category: 'Home & utilities', date: 'Aug 21, 2026', amount: 126.40, icon: '⌂', tone: 'home-bg', type: 'expense' },
  { description: 'Metro card reload', category: 'Transport', date: 'Aug 20, 2026', amount: 40, icon: '↝', tone: 'travel-bg', type: 'expense' },
  { description: 'Bookshop.org', category: 'Shopping', date: 'Aug 18, 2026', amount: 32.85, icon: '□', tone: 'shopping-bg', type: 'expense' }
];
const storedTransactions = localStorage.getItem('ledgerly-transactions');
const transactions = storedTransactions ? JSON.parse(storedTransactions) : initialTransactions;
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const get = (selector) => document.querySelector(selector);
function formatAmount(amount) { return currency.format(amount); }
function transactionMarkup(transaction) {
  const sign = transaction.type === 'income' ? '+' : '-';
  const amountClass = transaction.type === 'income' ? 'income-amount' : '';
  return `<div class="transaction-row"><span class="transaction-avatar ${transaction.tone}">${transaction.icon}</span><div><span class="transaction-name">${transaction.description}</span><span class="transaction-category">${transaction.category}</span></div><span class="transaction-date">${transaction.date}</span><span class="transaction-amount ${amountClass}">${sign}${formatAmount(transaction.amount)}</span></div>`;
}
function renderTransactions(list = transactions) {
  get('#recent-list').innerHTML = list.slice(0, 4).map(transactionMarkup).join('');
  get('#all-list').innerHTML = list.length ? list.map(transactionMarkup).join('') : '<div class="empty-state">No transactions match your filters.</div>';
}
function updateTotals() {
  const income = transactions.filter(item => item.type === 'income').reduce((sum, item) => sum + item.amount, 0);
  const expenses = transactions.filter(item => item.type === 'expense').reduce((sum, item) => sum + item.amount, 0);
  get('#income-value').textContent = formatAmount(income);
  get('#expense-value').textContent = formatAmount(expenses);
  get('#balance-value').textContent = formatAmount(income - expenses);
}
function openModal() { get('#expense-modal').classList.add('open'); get('#expense-modal').setAttribute('aria-hidden', 'false'); get('input[name="description"]').focus(); }
function closeModal() { get('#expense-modal').classList.remove('open'); get('#expense-modal').setAttribute('aria-hidden', 'true'); }
function showView(viewName) {
  document.querySelectorAll('.page-view').forEach(view => view.classList.remove('active-view'));
  get(`#${viewName}-view`).classList.add('active-view');
  document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item.dataset.view === viewName));
  document.querySelector('.sidebar').classList.remove('open');
}
document.querySelectorAll('.nav-item').forEach(item => item.addEventListener('click', () => showView(item.dataset.view)));
document.querySelectorAll('[data-view-target]').forEach(item => item.addEventListener('click', () => showView(item.dataset.viewTarget)));
get('#open-expense').addEventListener('click', openModal);
get('#open-expense-two').addEventListener('click', openModal);
get('#close-modal').addEventListener('click', closeModal);
get('#expense-modal').addEventListener('click', event => { if (event.target.id === 'expense-modal') closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });
get('.mobile-menu').addEventListener('click', () => get('.sidebar').classList.toggle('open'));
get('#expense-form').addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const category = formData.get('category');
  const tones = { 'Food & dining': ['⌁', 'food-bg'], 'Home & utilities': ['⌂', 'home-bg'], Transport: ['↝', 'travel-bg'], Shopping: ['□', 'shopping-bg'], Other: ['•', 'travel-bg'] };
  const [icon, tone] = tones[category] || tones.Other;
  transactions.unshift({ description: formData.get('description'), category, date: formData.get('date') === new Date().toISOString().slice(0, 10) ? 'Today' : formData.get('date'), amount: Number(formData.get('amount')), note: formData.get('note'), icon, tone, type: 'expense' });
  localStorage.setItem('ledgerly-transactions', JSON.stringify(transactions));
  renderTransactions(); updateTotals(); closeModal(); event.target.reset();
});
function filterTransactions() {
  const query = get('#transaction-search').value.toLowerCase();
  const category = get('#category-filter').value;
  const type = get('#type-filter').value;
  renderTransactions(transactions.filter(item => (!query || `${item.description} ${item.category}`.toLowerCase().includes(query)) && (category === 'all' || item.category === category) && (type === 'all' || item.type === type)));
}
get('#transaction-search').addEventListener('input', filterTransactions);
get('#category-filter').addEventListener('change', filterTransactions);
get('#type-filter').addEventListener('change', filterTransactions);
renderTransactions(); updateTotals();
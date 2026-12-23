const STORAGE_KEY = "pocketplan_transactions_v1";
const THEME_KEY = "pocketplan_theme_v1";

const form = document.querySelector("#transactionForm");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");
const transactionList = document.querySelector("#transactionList");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const filterType = document.querySelector("#filterType");

let transactions = loadTransactions();
let editingId = null;

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2
});

function localDateString(date = new Date()) {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10);
}

function loadTransactions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(isValidStoredTransaction) : [];
  } catch (error) {
    console.warn("Could not read saved transactions:", error);
    return [];
  }
}

function isValidStoredTransaction(item) {
  return item && typeof item.id === "string" &&
    typeof item.description === "string" &&
    Number.isFinite(Number(item.amount)) && Number(item.amount) > 0 &&
    ["income", "expense"].includes(item.type) &&
    typeof item.category === "string" && typeof item.date === "string";
}

function saveTransactions() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    document.querySelector("#storageStatus").textContent = "● Local storage on";
  } catch (error) {
    document.querySelector("#storageStatus").textContent = "Storage unavailable";
    showMessage("Your browser could not save this change. Check available storage.");
    console.error("Could not save transactions:", error);
  }
}

function showMessage(message = "") {
  document.querySelector("#formMessage").textContent = message;
}

function clearErrors() {
  ["descriptionError", "amountError", "dateError"].forEach(id => {
    document.getElementById(id).textContent = "";
  });
  showMessage();
}

function validateForm() {
  clearErrors();
  let valid = true;
  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const date = dateInput.value;

  if (!description) {
    document.querySelector("#descriptionError").textContent = "Please enter a description.";
    valid = false;
  }
  if (!amountInput.value || !Number.isFinite(amount) || amount <= 0) {
    document.querySelector("#amountError").textContent = "Enter an amount greater than zero.";
    valid = false;
  }
  if (!date) {
    document.querySelector("#dateError").textContent = "Please choose a date.";
    valid = false;
  }
  if (date && date > localDateString()) {
    document.querySelector("#dateError").textContent = "Date cannot be in the future.";
    valid = false;
  }
  return valid;
}

function resetForm() {
  form.reset();
  dateInput.value = localDateString();
  typeInput.value = "expense";
  editingId = null;
  document.querySelector("#formTitle").textContent = "Add a transaction";
  document.querySelector("#submitButton").textContent = "＋ Add transaction";
  document.querySelector("#cancelEdit").classList.add("hidden");
  clearErrors();
}

function handleFormSubmit(event) {
  event.preventDefault();
  if (!validateForm()) return;

  const transaction = {
    id: editingId || (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`),
    description: descriptionInput.value.trim(),
    amount: Number(Number(amountInput.value).toFixed(2)),
    type: typeInput.value,
    category: categoryInput.value,
    date: dateInput.value
  };

  if (editingId) {
    transactions = transactions.map(item => item.id === editingId ? transaction : item);
  } else {
    transactions = [transaction, ...transactions];
  }

  saveTransactions();
  render();
  resetForm();
}

function calculateTotals() {
  return transactions.reduce((totals, item) => {
    if (item.type === "income") totals.income += Number(item.amount);
    else totals.expenses += Number(item.amount);
    return totals;
  }, { income: 0, expenses: 0 });
}

function renderSummary() {
  const { income, expenses } = calculateTotals();
  const balance = income - expenses;
  document.querySelector("#totalIncome").textContent = currency.format(income);
  document.querySelector("#totalExpenses").textContent = currency.format(expenses);
  document.querySelector("#balance").textContent = currency.format(balance);
  document.querySelector("#balanceNote").textContent = balance < 0 ? "Expenses are higher than income" : "Your financial snapshot";
  document.querySelector("#transactionCount").textContent = transactions.length;
}

function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric"
  });
}

function createTransactionElement(item) {
  const article = document.createElement("article");
  article.className = "transaction-item";

  const symbol = document.createElement("div");
  symbol.className = `transaction-symbol ${item.type}`;
  symbol.setAttribute("aria-hidden", "true");
  symbol.textContent = item.type === "income" ? "↗" : "↘";

  const info = document.createElement("div");
  info.className = "transaction-info";
  const name = document.createElement("p");
  name.className = "transaction-name";
  name.textContent = item.description;
  const meta = document.createElement("p");
  meta.className = "transaction-meta";
  meta.textContent = `${item.category} · ${formatDate(item.date)}`;
  info.append(name, meta);

  const right = document.createElement("div");
  right.className = "transaction-right";
  const amount = document.createElement("p");
  amount.className = `transaction-amount ${item.type}`;
  amount.textContent = `${item.type === "income" ? "+" : "−"}${currency.format(item.amount)}`;

  const actions = document.createElement("div");
  actions.className = "item-actions";
  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.className = "small-action";
  editButton.textContent = "✎";
  editButton.setAttribute("aria-label", `Edit ${item.description}`);
  editButton.title = "Edit transaction";
  editButton.addEventListener("click", () => startEditing(item.id));

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "small-action delete";
  deleteButton.textContent = "×";
  deleteButton.setAttribute("aria-label", `Delete ${item.description}`);
  deleteButton.title = "Delete transaction";
  deleteButton.addEventListener("click", () => deleteTransaction(item.id));

  actions.append(editButton, deleteButton);
  right.append(amount, actions);
  article.append(symbol, info, right);
  return article;
}

function renderTransactions() {
  transactionList.replaceChildren();
  const query = searchInput.value.trim().toLowerCase();
  const filter = filterType.value;

  const visibleTransactions = transactions.filter(item => {
    const matchesSearch = `${item.description} ${item.category}`.toLowerCase().includes(query);
    const matchesType = filter === "all" || item.type === filter;
    return matchesSearch && matchesType;
  });

  if (visibleTransactions.length === 0) {
    const message = transactions.length === 0
      ? "Add your first income or expense to see it here."
      : "No entries match your search or filter.";
    const state = emptyState.cloneNode(true);
    state.querySelector("p").textContent = message;
    state.querySelector("h3").textContent = transactions.length === 0 ? "No transactions yet" : "Nothing found";
    transactionList.append(state);
    return;
  }

  visibleTransactions.forEach(item => transactionList.append(createTransactionElement(item)));
}

function renderCategoryBreakdown() {
  const container = document.querySelector("#categoryBreakdown");
  container.replaceChildren();
  const expensesByCategory = transactions
    .filter(item => item.type === "expense")
    .reduce((totals, item) => {
      totals[item.category] = (totals[item.category] || 0) + Number(item.amount);
      return totals;
    }, {});

  const entries = Object.entries(expensesByCategory).sort((a, b) => b[1] - a[1]);
  if (entries.length === 0) {
    const message = document.createElement("p");
    message.className = "muted-empty";
    message.textContent = "Your category insights will appear once you add expenses.";
    container.append(message);
    return;
  }

  const largest = entries[0][1];
  entries.forEach(([category, amount]) => {
    const row = document.createElement("div");
    row.className = "category-row";
    const name = document.createElement("span");
    name.className = "category-name";
    name.textContent = category;
    const track = document.createElement("div");
    track.className = "bar-track";
    track.setAttribute("role", "img");
    track.setAttribute("aria-label", `${category}: ${currency.format(amount)}`);
    const fill = document.createElement("div");
    fill.className = "bar-fill";
    fill.style.width = `${(amount / largest) * 100}%`;
    track.append(fill);
    const value = document.createElement("span");
    value.className = "category-value";
    value.textContent = currency.format(amount);
    row.append(name, track, value);
    container.append(row);
  });
}

function render() {
  renderSummary();
  renderTransactions();
  renderCategoryBreakdown();
}

function deleteTransaction(id) {
  const item = transactions.find(transaction => transaction.id === id);
  if (!item) return;
  if (!window.confirm(`Delete "${item.description}"?`)) return;
  transactions = transactions.filter(transaction => transaction.id !== id);
  if (editingId === id) resetForm();
  saveTransactions();
  render();
}

function startEditing(id) {
  const item = transactions.find(transaction => transaction.id === id);
  if (!item) return;
  editingId = id;
  descriptionInput.value = item.description;
  amountInput.value = item.amount;
  typeInput.value = item.type;
  categoryInput.value = item.category;
  dateInput.value = item.date;
  document.querySelector("#formTitle").textContent = "Edit transaction";
  document.querySelector("#submitButton").textContent = "Save changes";
  document.querySelector("#cancelEdit").classList.remove("hidden");
  clearErrors();
  descriptionInput.focus();
  document.querySelector("#transactionForm").scrollIntoView({ behavior: "smooth", block: "center" });
}

function exportCSV() {
  if (transactions.length === 0) {
    showMessage("Add at least one transaction before exporting.");
    return;
  }
  const headings = ["Description", "Amount (INR)", "Type", "Category", "Date"];
  const rows = transactions.map(item => [
    item.description, item.amount, item.type, item.category, item.date
  ]);
  const escapeCSV = value => `"${String(value).replace(/"/g, '""')}"`;
  const csv = [headings, ...rows].map(row => row.map(escapeCSV).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "pocketplan-transactions.csv";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function setTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  document.querySelector("#themeIcon").textContent = isDark ? "☀" : "☾";
  document.querySelector("#themeToggle").setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  try { localStorage.setItem(THEME_KEY, theme); } catch (error) { console.warn("Theme preference was not saved.", error); }
}

form.addEventListener("submit", handleFormSubmit);
document.querySelector("#cancelEdit").addEventListener("click", resetForm);
searchInput.addEventListener("input", renderTransactions);
filterType.addEventListener("change", renderTransactions);
document.querySelector("#exportButton").addEventListener("click", exportCSV);
document.querySelector("#themeToggle").addEventListener("click", () => {
  setTheme(document.body.classList.contains("dark") ? "light" : "dark");
});

document.querySelector("#todayLabel").textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "short", day: "numeric", month: "short", year: "numeric"
});
document.querySelector("#year").textContent = new Date().getFullYear();
dateInput.max = localDateString();
dateInput.value = localDateString();

try {
  setTheme(localStorage.getItem(THEME_KEY) || "light");
} catch (error) {
  setTheme("light");
}
render();

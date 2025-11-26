const links = document.querySelectorAll('.nav-links a');
for (const link of links) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
}

const expenseForm = document.getElementById('expense-form');
const expenseTableBody = document.querySelector('#expense-table tbody');
const totalExpenseEl = document.getElementById('total-expense');
let totalExpense = 0;

expenseForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('expense-name').value;
    const amount = parseFloat(document.getElementById('expense-amount').value);

    // Add row to table
    const row = document.createElement('tr');
    row.innerHTML = `<td>${name}</td><td>${amount.toFixed(2)}</td>`;
    expenseTableBody.appendChild(row);

    // Update total
    totalExpense += amount;
    totalExpenseEl.textContent = totalExpense.toFixed(2);

    // Update net profit
    updateNetProfit();

    // Reset form
    expenseForm.reset();
});

const harvestForm = document.getElementById('harvest-form');
const harvestTableBody = document.querySelector('#harvest-table tbody');
const totalIncomeEl = document.getElementById('total-income');
const netProfitEl = document.getElementById('net-profit');
let totalIncome = 0;

harvestForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const crop = document.getElementById('harvest-name').value;
    const yieldKg = parseFloat(document.getElementById('harvest-yield').value);
    const income = parseFloat(document.getElementById('harvest-income').value);
    const notes = document.getElementById('harvest-notes').value;

    // Add row to table
    const row = document.createElement('tr');
    row.innerHTML = `<td>${crop}</td><td>${yieldKg.toFixed(2)}</td><td>${income.toFixed(2)}</td><td>${notes}</td>`;
    harvestTableBody.appendChild(row);

    // Update total income
    totalIncome += income;
    totalIncomeEl.textContent = totalIncome.toFixed(2);

    // Update net profit
    updateNetProfit();

    // Reset form
    harvestForm.reset();
});

function updateNetProfit() {
    const net = totalIncome - totalExpense;
    netProfitEl.textContent = net.toFixed(2);
}

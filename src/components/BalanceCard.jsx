import React from 'react';

const BalanceCard = ({ transactions }) => {
  const amounts = transactions.map(transaction => transaction.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
  
  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);

  const expense = (
    amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1
  ).toFixed(2);

  return (
    <div className="glass-panel balance-card">
      <h3>Total Balance</h3>
      <h1 className="balance-amount">${total}</h1>
      <div className="stats-row">
        <div className="stat-item">
          <div className="stat-label">Income</div>
          <div className="stat-value income">+${income}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Expense</div>
          <div className="stat-value expense">-${expense}</div>
        </div>
      </div>
    </div>
  );
};

export default BalanceCard;

import React, { useState } from 'react';
import './App.css';
import BalanceCard from './components/BalanceCard';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';
import ChartComponent from './components/ChartComponent';

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, text: 'Freelance Payment', amount: 1200, date: '11/15/2023' },
    { id: 2, text: 'Grocery Shopping', amount: -85, date: '11/16/2023' },
    { id: 3, text: 'Netflix Subscription', amount: -15, date: '11/17/2023' },
    { id: 4, text: 'Stock Dividend', amount: 150, date: '11/18/2023' },
  ]);

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">NeonFinance</div>
        <button className="glass-panel" style={{ padding: '8px 16px', borderRadius: '50px' }}>
          Profile
        </button>
      </header>

      <div className="dashboard-grid">
        <div className="main-content">
          <BalanceCard transactions={transactions} />
          <TransactionList transactions={transactions} />
        </div>

        <div className="sidebar" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <AddTransaction onAdd={addTransaction} />
          <ChartComponent transactions={transactions} />
        </div>
      </div>
    </div>
  );
}

export default App;

import React from 'react';

const TransactionList = ({ transactions }) => {
    return (
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Recent Transactions</h3>
            <div className="transactions-section">
                {transactions.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)' }}>No transactions yet.</p>
                ) : (
                    transactions.map((transaction) => (
                        <div key={transaction.id} className="transaction-item glass-panel" style={{ background: 'rgba(255,255,255,0.02)', border: 'none' }}>
                            <div className="t-info">
                                <h4>{transaction.text}</h4>
                                <span className="t-date">{transaction.date}</span>
                            </div>
                            <div className={`t-amount ${transaction.amount < 0 ? 'negative' : 'positive'}`}>
                                {transaction.amount < 0 ? '-' : '+'}${Math.abs(transaction.amount)}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TransactionList;

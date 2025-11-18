import React, { useState } from 'react';

const AddTransaction = ({ onAdd }) => {
    const [text, setText] = useState('');
    const [amount, setAmount] = useState('');

    const onSubmit = (e) => {
        e.preventDefault();

        if (!text || !amount) return;

        const newTransaction = {
            id: Math.floor(Math.random() * 100000000),
            text,
            amount: +amount,
            date: new Date().toLocaleDateString()
        };

        onAdd(newTransaction);
        setText('');
        setAmount('');
    };

    return (
        <div className="glass-panel add-transaction-form">
            <h3>Add New Transaction</h3>
            <form onSubmit={onSubmit}>
                <div className="form-group">
                    <label className="form-label">Description</label>
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Enter description..."
                        className="input-field"
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Amount</label>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>(negative - expense, positive - income)</p>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Enter amount..."
                        className="input-field"
                    />
                </div>
                <button className="btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
                    Add Transaction
                </button>
            </form>
        </div>
    );
};

export default AddTransaction;

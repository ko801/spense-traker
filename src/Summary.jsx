import React from 'react';

function Summary({ expenses, setFilter }) {
    const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);

    return (
        <div className="summary">
            <select onChange={(e) => setFilter(e.target.value)}>
                <option>All</option>
                <option>Food</option>
                <option>Travel</option>
                <option>Shopping</option>
                <option>Bills</option>
            </select>
            <div className="total-card">
                <span>Total Expense</span>
                <h2>₹{total}</h2>
            </div>
        </div>
    );
}

export default Summary;
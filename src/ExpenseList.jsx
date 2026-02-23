import React from 'react';
import { FiTrash2 } from "react-icons/fi";

function ExpenseList({ expenses, deleteExpense }) {
    if (!expenses.length) return <p>No expenses yet.</p>;

    return (
        <ul className="list">
            {expenses.map((exp) => (
                <li key={exp.id}>
                    <span>{exp.title} ({exp.category})</span>
                    <div>
                        <span>₹{exp.amount}</span>
                        <button onClick={() => deleteExpense(exp.id)}>
                            <FiTrash2 style={{ color: "red", fontSize: "15px" }} />
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
}

export default ExpenseList;
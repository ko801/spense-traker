import React, { useState, useEffect } from 'react';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import Summary from './Summary';
import ThemeToggle from './ThemeToggle';

function App() {
  const [expenses, setExpenses] = useState(
    JSON.parse(localStorage.getItem('expenses')) || []
  );
  const [filter, setFilter] = useState('All');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => setExpenses([expense, ...expenses]);
  const deleteExpense = (id) =>
    setExpenses(expenses.filter((exp) => exp.id !== id));

  const filteredExpenses =
    filter === 'All'
      ? expenses
      : expenses.filter((exp) => exp.category === filter);

  return (
    <div className={darkMode ? 'container dark' : 'container'}>
      <header className="header">
        <h1>Expense Tracker</h1>
        <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      </header>

      <ExpenseForm addExpense={addExpense} />
      <Summary expenses={filteredExpenses} setFilter={setFilter} />
      <ExpenseList expenses={filteredExpenses} deleteExpense={deleteExpense} />
    </div>
  );
}

export default App;
import React from 'react';
import { Link } from 'react-router-dom';
import ExpenseCard from './ExpenseCard';

const categoryBadgeClass = {
  Food: 'cat-food',
  Transport: 'cat-transport',
  Shopping: 'cat-shopping',
  Entertainment: 'cat-entertainment',
  Bills: 'cat-bills',
  Health: 'cat-health',
  Education: 'cat-education',
  Travel: 'cat-travel',
  Other: 'cat-other'
};

const ExpenseTable = ({ expenses, onDeleteClick }) => {
  return (
    <>
      {/* Desktop Table View */}
      <div className="table-responsive desktop-only-table">
        <table className="app-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => {
              const badge = categoryBadgeClass[expense.category] || 'cat-other';
              const formattedDate = new Date(expense.date).toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
              });

              return (
                <tr key={expense._id}>
                  <td>{formattedDate}</td>
                  <td>
                    <span className={`category-tag ${badge}`}>
                      {expense.category}
                    </span>
                  </td>
                  <td className="description-col">{expense.description}</td>
                  <td className="amount-col font-bold">
                    ₹{expense.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="text-center actions-col">
                    <Link to={`/expense/${expense._id}`} className="action-btn view-btn" title="View details">
                      👁️
                    </Link>
                    <Link to={`/edit-expense/${expense._id}`} className="action-btn edit-btn" title="Edit expense">
                      ✏️
                    </Link>
                    <button
                      onClick={() => onDeleteClick(expense._id)}
                      className="action-btn delete-btn"
                      title="Delete expense"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Grid View */}
      <div className="mobile-cards-container">
        {expenses.map((expense) => (
          <ExpenseCard
            key={expense._id}
            expense={expense}
            onDeleteClick={onDeleteClick}
          />
        ))}
      </div>
    </>
  );
};

export default ExpenseTable;
import React from 'react';
import { Link } from 'react-router-dom';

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

const ExpenseCard = ({ expense, onDeleteClick }) => {
  const badge = categoryBadgeClass[expense.category] || 'cat-other';
  const formattedDate = new Date(expense.date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  return (
    <div className="expense-mobile-card">
      <div className="expense-card-top">
        <span className={`category-tag ${badge}`}>{expense.category}</span>
        <span className="card-mobile-amount">₹{expense.amount.toLocaleString('en-IN')}</span>
      </div>
      <div className="expense-card-mid">
        <p className="card-mobile-desc">{expense.description}</p>
        <span className="card-mobile-date">{formattedDate}</span>
      </div>
      <div className="expense-card-actions">
        <Link to={`/expense/${expense._id}`} className="btn-action-view">
          View
        </Link>
        <Link to={`/edit-expense/${expense._id}`} className="btn-action-edit">
          Edit
        </Link>
        <button
          onClick={() => onDeleteClick(expense._id)}
          className="btn-action-delete"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ExpenseCard;
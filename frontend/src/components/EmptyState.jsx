import React from 'react';
import { Link } from 'react-router-dom';

const EmptyState = ({
  title = 'No expenses found',
  message = 'Start tracking your spending by adding your first expense.',
  showButton = true
}) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">📋</div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-text">{message}</p>
      {showButton && (
        <Link to="/add-expense" className="btn btn-primary mt-3">
          + Add Expense
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
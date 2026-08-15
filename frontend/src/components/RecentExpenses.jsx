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

const RecentExpenses = ({ expenses }) => {
  return (
    <div className="dashboard-widget full-width-widget">
      <div className="widget-header space-between">
        <div>
          <h3 className="widget-title">Recent Expenses</h3>
          <span className="widget-sub">Your latest 5 financial activities</span>
        </div>
        <Link to="/expenses" className="btn btn-outline-sm">
          View All Expenses &rarr;
        </Link>
      </div>

      {!expenses || expenses.length === 0 ? (
        <p className="empty-text">No recent transactions recorded.</p>
      ) : (
        <div className="table-responsive">
          <table className="app-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Action</th>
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
                    <td className="amount-col font-bold">₹{expense.amount.toLocaleString('en-IN')}</td>
                    <td>
                      <Link to={`/expense/${expense._id}`} className="btn-link-action">
                        View
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RecentExpenses;
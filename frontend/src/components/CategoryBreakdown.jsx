import React from 'react';

const categoryColorMap = {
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

const CategoryBreakdown = ({ categories, totalExpenses }) => {
  if (!categories || categories.length === 0) {
    return (
      <div className="dashboard-widget">
        <h3 className="widget-title">Category Breakdown</h3>
        <p className="empty-text">No categorical expense data recorded yet.</p>
      </div>
    );
  }

  const safeTotal = totalExpenses > 0 ? totalExpenses : 1;

  return (
    <div className="dashboard-widget">
      <div className="widget-header">
        <h3 className="widget-title">Category Breakdown</h3>
        <span className="widget-sub">Spending by Category</span>
      </div>

      <div className="category-list">
        {categories.map((item) => {
          const percentage = Math.round((item.total / safeTotal) * 100);
          const colorClass = categoryColorMap[item.category] || 'cat-other';

          return (
            <div key={item.category} className="category-item">
              <div className="category-info">
                <span className={`category-tag ${colorClass}`}>
                  {item.category}
                </span>
                <span className="category-amount">
                  ₹{item.total.toLocaleString('en-IN')}
                  <small className="category-percent">({percentage}%)</small>
                </span>
              </div>
              <div className="progress-track">
                <div 
                  className={`progress-fill ${colorClass}-bg`} 
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryBreakdown;
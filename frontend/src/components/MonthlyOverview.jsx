import React from 'react';

const MonthlyOverview = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="dashboard-widget">
        <h3 className="widget-title">Monthly Spending Overview</h3>
        <p className="empty-text">No spending records available for this year.</p>
      </div>
    );
  }

  // Calculate highest monthly spend to scale relative bar heights/widths
  const maxSpend = Math.max(...data.map((item) => item.total), 1);

  return (
    <div className="dashboard-widget">
      <div className="widget-header">
        <h3 className="widget-title">Monthly Spending Overview</h3>
        <span className="widget-sub">Current Year Distribution</span>
      </div>

      <div className="monthly-chart-container">
        {data.map((item) => {
          const heightPercent = Math.round((item.total / maxSpend) * 100);
          return (
            <div key={item.month} className="monthly-bar-group">
              <div className="bar-track-vertical">
                <div 
                  className="bar-fill-vertical" 
                  style={{ height: `${item.total > 0 ? Math.max(heightPercent, 8) : 0}%` }}
                  title={`${item.month}: ₹${item.total.toLocaleString('en-IN')}`}
                ></div>
              </div>
              <span className="bar-amount">
                {item.total > 0 ? `₹${(item.total / 1000).toFixed(1)}k` : '₹0'}
              </span>
              <span className="bar-label">{item.month.substring(0, 3)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MonthlyOverview;
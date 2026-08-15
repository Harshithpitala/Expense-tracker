import React from 'react';

const SummaryCard = ({ title, amount, subtitle, icon, colorClass }) => {
  const formattedAmount = typeof amount === 'number' 
    ? `₹${amount.toLocaleString('en-IN')}` 
    : amount;

  return (
    <div className={`summary-card ${colorClass || 'card-blue'}`}>
      <div className="card-header">
        <span className="card-title">{title}</span>
        <span className="card-icon">{icon}</span>
      </div>
      <div className="card-body">
        <h3 className="card-amount">{formattedAmount}</h3>
        {subtitle && <span className="card-subtitle">{subtitle}</span>}
      </div>
    </div>
  );
};

export default SummaryCard;
import React from "react";
import "./TaxSummary.css";

const TaxSummary = ({ income, taxAmount, months }) => {
  const taxPercentage = income > 0 ? (taxAmount / income) * 100 : 0;
  const strokeDashoffset = 440 - (440 * taxPercentage) / 100;
  months = months || 12;

  return (
    <div className="tax-summary-container">
      <h3>Tax Summary</h3>
      <div className="chart-and-info">
        <div className="circular-chart">
          <svg width="160" height="160">
            <circle className="bg" cx="80" cy="80" r="70" strokeWidth="15" />
            <circle
              className="progress"
              cx="80"
              cy="80"
              r="70"
              strokeWidth="15"
              strokeDasharray="440"
              strokeDashoffset={strokeDashoffset}
            />
            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dy=".3em"
              className="percentage-text"
            >
              {taxPercentage.toFixed(1)}%
            </text>
          </svg>
        </div>
        <div className="tax-info">
          <p>
            <strong>Gross Income:</strong> ₹
            {Math.round(income).toLocaleString()}
          </p>
          <p>
            <strong>Tax Payable:</strong> ₹
            {Math.round(taxAmount).toLocaleString()}
          </p>
          <p>
            <strong>
              Tax Payable Per Month and total months are {months}:
            </strong>{" "}
            ₹{Math.round(taxAmount / months).toLocaleString()}
          </p>
          <p>
            <strong>Tax % of Income:</strong> {taxPercentage.toFixed(1)}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default TaxSummary;

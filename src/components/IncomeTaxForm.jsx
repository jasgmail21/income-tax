import React, { useState, useEffect, useRef } from "react";
import "./IncomeTaxForm.css";
import TaxSummary from "./TaxSummary";

const STANDARD_DEDUCTION = 75000;
const NON_TAXABLE_INCOME = 1200000;
const CESS_RATE = 0.04;
const TAX_BRACKETS = [
  { min: 0, max: 400000, rate: 0 },
  { min: 400000, max: 800000, rate: 0.05 },
  { min: 800000, max: 1200000, rate: 0.1 },
  { min: 1200000, max: 1600000, rate: 0.15 },
  { min: 1600000, max: 2000000, rate: 0.2 },
  { min: 2000000, max: 2400000, rate: 0.25 },
  { min: 2400000, max: 1000000000000000, rate: 0.3 },
];

const IncomeTaxForm = () => {
  const [taxRegime, setTaxRegime] = useState("new");
  const [grossIncome, setGrossIncome] = useState("");
  const [taxAmount, setTaxAmount] = useState(null);
  const [months, setMonths] = useState("");

  const hasSubmitted = useRef(false);
  const formRef = useRef();
  useEffect(() => {
    if (!hasSubmitted.current) return;
    if (grossIncome !== "") {
      const tax = calculateTax(taxRegime, grossIncome);
      setTaxAmount(tax);
    }
  }, [grossIncome]);

  const handleToggle = () => {
    setTaxRegime((prev) => (prev === "old" ? "new" : "old"));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(formRef.current);
    //console.log(formRef.current.taxRegime.checked);
    //console.log(formRef.current.taxRegime.name);
    const data = Object.fromEntries(formData.entries());
    setMonths(data.months);
    console.log(months);
    setGrossIncome(grossIncome);
    let tax = calculateTax(grossIncome);
    setTaxAmount(tax);
    hasSubmitted.current = true;
  };

  function calculateTax(grossIncome) {
    // Calculate tax based on selected regime
    let taxableIncome = parseFloat(grossIncome) - STANDARD_DEDUCTION;
    if (taxableIncome <= parseFloat(NON_TAXABLE_INCOME)) {
      return 0;
    } else {
      let tax = 0;
      for (const bracket of TAX_BRACKETS) {
        if (taxableIncome > bracket.max) {
          tax += (bracket.max - bracket.min) * bracket.rate;
        } else {
          tax += (taxableIncome - bracket.min) * bracket.rate;
          break;
        }
      }
      tax += tax * CESS_RATE;
      return tax;
    }

    // Future: Calculate tax based on selected regime
  }

  return (
    <div className="tax-form-page">
      <h2>Income Tax Calculator</h2>
      <div className="form-summary-wrapper">
        <div className="tax-form-container">
          <form ref={formRef} onSubmit={handleSubmit} className="tax-form">
            <div className="form-group toggle-group">
              <label>Tax Regime:</label>
              <div className="toggle-switch">
                <span className={taxRegime === "old" ? "active" : ""}>Old</span>
                <label className="switch">
                  <input
                    type="checkbox"
                    disabled={true}
                    name="taxRegime"
                    onChange={handleToggle}
                    checked={taxRegime === "new"}
                  />
                  <span className="slider round"></span>
                </label>
                <span className={taxRegime === "new" ? "active" : ""}>New</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="income">Gross Income (₹):</label>
              <input
                type="number"
                id="income"
                name="grossIncome"
                value={grossIncome}
                onChange={(e) => setGrossIncome(e.target.value)}
                placeholder="Enter your gross income"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="month">Total Month(s)</label>
              <input
                type="number"
                id="months"
                name="months"
                max={12}
                //value={grossIncome}
                //onChange={(e) => setGrossIncome(e.target.value)}
                placeholder="Enter months for calculations"
              />
            </div>

            <button type="submit" className="submit-btn">
              Calculate Tax
            </button>
          </form>
        </div>

        {taxAmount !== null && taxAmount > 0 ? (
          <TaxSummary
            income={parseFloat(grossIncome)}
            taxAmount={parseFloat(taxAmount)}
            months={parseFloat(months)}
          />
        ) : taxAmount === 0 ? (
          <div className="no-tax-message">
            <h3>🎉 Hurray! No Tax!</h3>
            <p>You don’t have to pay any income tax for this financial year.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default IncomeTaxForm;

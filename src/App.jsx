
import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10");
  const [tenure, setTenure] = useState("5");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);
  };

  const calculateEMI = () => {
    const P = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    if (
      amount === "" ||
      rate === "" ||
      tenure === "" ||
      !Number.isFinite(P) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      P <= 0 ||
      annualRate < 0 ||
      years <= 0
    ) {
      setError("Please enter valid loan details.");
      setResult(null);
      return;
    }

    const R = annualRate / 12 / 100;
    const N = years * 12;

    const emi =
      R === 0
        ? P / N
        : (P * R * Math.pow(1 + R, N)) /
          (Math.pow(1 + R, N) - 1);

    const totalPayment = emi * N;
    const totalInterest = totalPayment - P;

    setResult({
      emi,
      totalPayment,
      totalInterest,
    });

    setError("");
  };

  const resetCalculator = () => {
    setAmount("500000");
    setRate("10");
    setTenure("5");
    setResult(null);
    setError("");
  };

  return (
    <div className="page">
      <div className="calculator-card">

        <header className="header">
          <div className="logo">
            <span>₹</span>
          </div>

          <h1>EMI Calculator</h1>

          <p>
            Plan your finances smartly.
            Calculate your monthly loan payments with ease.
          </p>
        </header>

        <div className="calculator-content">

          <section className="input-section">
            <div className="section-heading">
              <h2>Loan Details</h2>
              <span>Enter your details</span>
            </div>

            <div className="form-group">
              <label htmlFor="amount">Loan Amount</label>

              <div className="input-wrapper">
                <span className="input-symbol">₹</span>
                <input
                  id="amount"
                  type="number"
                  min="1"
                  placeholder="Enter loan amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="rate">Annual Interest Rate</label>

              <div className="input-wrapper">
                <input
                  id="rate"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Enter interest rate"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                />
                <span className="input-suffix">%</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="tenure">Loan Tenure</label>

              <div className="input-wrapper">
                <input
                  id="tenure"
                  type="number"
                  min="0.01"
                  step="0.5"
                  placeholder="Enter loan tenure"
                  value={tenure}
                  onChange={(e) => setTenure(e.target.value)}
                />
                <span className="input-suffix">Years</span>
              </div>
            </div>

            {error && <p className="error">{error}</p>}

            <button
              className="calculate-btn"
              onClick={calculateEMI}
            >
              Calculate EMI <span>→</span>
            </button>

            <button
              className="reset-btn"
              onClick={resetCalculator}
            >
              Reset Calculator
            </button>
          </section>

          <section className="result-section">
            <div className="result-top">
              <div className="result-icon">₹</div>
              <span className="result-label">YOUR MONTHLY EMI</span>
            </div>

            {result ? (
              <>
                <h2 className="emi-amount">
                  {formatCurrency(result.emi)}
                </h2>

                <p className="result-description">
                  Your estimated monthly loan installment
                </p>

                <div className="result-divider"></div>

                <div className="result-row">
                  <span>Principal Amount</span>
                  <strong>{formatCurrency(Number(amount))}</strong>
                </div>

                <div className="result-row">
                  <span>Total Interest</span>
                  <strong>{formatCurrency(result.totalInterest)}</strong>
                </div>

                <div className="result-row total-row">
                  <span>Total Payment</span>
                  <strong>{formatCurrency(result.totalPayment)}</strong>
                </div>

                <div className="result-note">
                  <span>✓</span>
                  Calculation completed successfully
                </div>
              </>
            ) : (
              <div className="empty-result">
                <div className="empty-icon">📊</div>
                <h3>Your EMI will appear here</h3>
                <p>
                  Enter your loan details and click
                  Calculate EMI to see your results.
                </p>
              </div>
            )}
          </section>

        </div>

        <footer>
          <p>© 2026 EMI Calculator. All rights reserved.</p>
          <p>Simple • Smart • Secure</p>
        </footer>

      </div>
    </div>
  );
}

export default App;

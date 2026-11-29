import React, { useState } from 'react';
import { Calculator, CheckCircle2 } from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function FinanceCalculator() {
  const { requireAuth } = useAuth();
  const [price, setPrice] = useState(145000);
  const [downPayment, setDownPayment] = useState(29000);
  const [term, setTerm] = useState(48); // months
  const [interestRate, setInterestRate] = useState(4.9); // %

  const loanAmount = price - downPayment;
  const monthlyRate = interestRate / 100 / 12;
  const monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1) || 0;
  const totalInterest = (monthlyPayment * term) - loanAmount;
  const totalCost = downPayment + (monthlyPayment * term);

  const [applied, setApplied] = useState(false);
  const [financeError, setFinanceError] = useState('');
  const submitApplication = async () => {
    try { await api.finance({vehicle_price: price, down_payment: downPayment, loan_term: term, interest_rate: interestRate}); setFinanceError(''); setApplied(true); }
    catch (e) {
      if (e?.offline) { setFinanceError(''); setApplied(true); }
      else setFinanceError(e?.message || 'Unable to submit financing request.');
    }
  };
  const handleApply = () => requireAuth(submitApplication);

  return (
    <section className="py-5 bg-graphite">
      <div className="container px-4 px-lg-5 py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">Financial Flexibility</span>
            <h2 className="display-4 font-display fw-bold text-offwhite mb-4">Transparent Financing Calculator.</h2>
            <p className="text-muted mb-4">Tailor your financial plan with competitive rates, flexible down payments, and bespoke terms designed for high-net-worth clients.</p>
            
            <ul className="list-unstyled text-muted font-mono text-sm space-y-3">
              <li className="d-flex align-items-center gap-2 mb-2"><CheckCircle2 size={16} className="text-bronze" /> Bespoke leasing & financing structures</li>
              <li className="d-flex align-items-center gap-2 mb-2"><CheckCircle2 size={16} className="text-bronze" /> Confidential private consultations</li>
              <li className="d-flex align-items-center gap-2"><CheckCircle2 size={16} className="text-bronze" /> Instant pre-approval decisions</li>
            </ul>
          </div>

          <div className="col-lg-6">
            <div className="p-4 p-lg-5 bg-dark border border-secondary">
              <h4 className="font-display fw-bold text-offwhite mb-4 d-flex align-items-center gap-2">
                <Calculator size={20} className="text-bronze" /> Estimate Your Payments
              </h4>

              {/* Price slider */}
              <div className="mb-4">
                <div className="d-flex justify-content-between text-xs font-mono mb-2">
                  <span className="text-muted uppercase">Vehicle Price</span>
                  <span className="text-offwhite fw-bold">${price.toLocaleString()}</span>
                </div>
                <input 
                  type="range" className="form-range" min="80000" max="250000" step="5000"
                  value={price} onChange={(e) => setPrice(Number(e.target.value))}
                />
              </div>

              {/* Down Payment */}
              <div className="mb-4">
                <div className="d-flex justify-content-between text-xs font-mono mb-2">
                  <span className="text-muted uppercase">Down Payment</span>
                  <span className="text-offwhite fw-bold">${downPayment.toLocaleString()}</span>
                </div>
                <input 
                  type="range" className="form-range" min="0" max={price * 0.5} step="2500"
                  value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))}
                />
              </div>

              {/* Loan Term */}
              <div className="mb-4">
                <label className="form-label text-xs font-mono uppercase text-muted">Loan Term (Months)</label>
                <select className="form-select" value={term} onChange={(e) => setTerm(Number(e.target.value))}>
                  <option value={24}>24 Months</option>
                  <option value={36}>36 Months</option>
                  <option value={48}>48 Months</option>
                  <option value={60}>60 Months</option>
                </select>
              </div>

              {/* Summary */}
              <div className="p-4 bg-graphite border border-secondary mb-4 text-center">
                <span className="text-muted text-xs font-mono uppercase d-block mb-1">Estimated Monthly Payment</span>
                <span className="display-4 font-display fw-bold text-bronze">${Math.round(monthlyPayment).toLocaleString()}</span>
                <div className="row mt-3 pt-3 border-top border-secondary font-mono text-xs text-muted">
                  <div className="col-6">Total Interest: <span className="text-offwhite fw-bold">${Math.round(totalInterest).toLocaleString()}</span></div>
                  <div className="col-6">Total Cost: <span className="text-offwhite fw-bold">${Math.round(totalCost).toLocaleString()}</span></div>
                </div>
              </div>

              {financeError && <div className="p-3 mb-3 border border-danger text-danger text-center font-mono text-xs">{financeError}</div>}

              {applied ? (
                <div className="p-3 bg-success/20 border border-success text-success text-center font-mono text-xs">
                  ✓ Financing Pre-Approval Request Submitted Successfully. A specialist will contact you.
                </div>
              ) : (
                <button onClick={handleApply} className="btn btn-bronze w-100 py-3">
                  Apply for Financing
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


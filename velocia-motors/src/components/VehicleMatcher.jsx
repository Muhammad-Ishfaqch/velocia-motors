import React, { useState } from 'react';
import { Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import api from '../api/client';

export default function VehicleMatcher({ vehicles, onSelectVehicle }) {
  const [priority, setPriority] = useState('Performance');
  const [budget, setBudget] = useState('100K+');
  const [driving, setDriving] = useState('Highway');
  const [result, setResult] = useState(null);

  const handleMatch = async () => {
    try {
      const response = await api.matcher({ priority, budget, driving });
      setResult(response.data.vehicle);
    } catch (error) {
      // Preserve the original local algorithm as a resilient offline fallback.
      let match = vehicles[0];
      if (priority === 'Efficiency' || priority === 'Family') match = vehicles.find(v => v.category === 'Electric' || v.category === 'SUV') || vehicles[3];
      else if (priority === 'Luxury') match = vehicles.find(v => v.category === 'Luxury') || vehicles[2];
      else if (budget === 'Under $60K') match = vehicles[7] || vehicles[0];
      setResult(match);
    }
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <section className="py-5 bg-graphite border-top border-secondary">
      <div className="container px-4 px-lg-5 py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center mb-5">
            <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">Interactive AI Advisor</span>
            <h2 className="display-4 font-display fw-bold text-offwhite">Which VÉLOCIA Is Right For You?</h2>
            <p className="text-muted">Answer three quick questions to let our advanced recommendation engine curate your ideal flagship vehicle.</p>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            {!result ? (
              <div className="p-4 p-lg-5 bg-dark border border-secondary">
                {/* Question 1 */}
                <div className="mb-4">
                  <label className="form-label font-display fw-bold text-offwhite mb-2 fs-5">1. What matters most to you?</label>
                  <div className="row g-2">
                    {['Performance', 'Luxury', 'Efficiency', 'Family', 'Adventure'].map(opt => (
                      <div key={opt} className="col-4">
                        <button
                          onClick={() => setPriority(opt)}
                          className={`btn w-100 py-3 text-xs font-mono uppercase ${priority === opt ? 'btn-bronze' : 'btn-graphite bg-graphite text-offwhite border-secondary'}`}
                          style={{ borderRadius: '0px' }}
                        >
                          {opt}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Question 2 */}
                <div className="mb-4">
                  <label className="form-label font-display fw-bold text-offwhite mb-2 fs-5">2. Target Budget</label>
                  <div className="row g-2">
                    {['Under $60K', '$60K–$100K', '$100K+'].map(b => (
                      <div key={b} className="col-4">
                        <button
                          onClick={() => setBudget(b)}
                          className={`btn w-100 py-3 text-xs font-mono uppercase ${budget === b ? 'btn-bronze' : 'btn-graphite bg-graphite text-offwhite border-secondary'}`}
                          style={{ borderRadius: '0px' }}
                        >
                          {b}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Question 3 */}
                <div className="mb-5">
                  <label className="form-label font-display fw-bold text-offwhite mb-2 fs-5">3. Primary Driving Environment</label>
                  <div className="row g-2">
                    {['City', 'Highway', 'Mixed'].map(d => (
                      <div key={d} className="col-4">
                        <button
                          onClick={() => setDriving(d)}
                          className={`btn w-100 py-3 text-xs font-mono uppercase ${driving === d ? 'btn-bronze' : 'btn-graphite bg-graphite text-offwhite border-secondary'}`}
                          style={{ borderRadius: '0px' }}
                        >
                          {d}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <button onClick={handleMatch} className="btn btn-bronze w-100 py-3 d-flex align-items-center justify-content-center gap-2">
                  <Sparkles size={18} />
                  <span>Generate Match Recommendation</span>
                </button>
              </div>
            ) : (
              <div className="p-4 p-lg-5 bg-dark border border-bronze animate-fade-in text-center">
                <span className="text-bronze font-mono text-xs uppercase tracking-widest d-block mb-2">Recommendation Result</span>
                <h3 className="display-5 font-display fw-bold text-offwhite mb-4">We recommend the <br /><span className="text-bronze">{result.name}</span></h3>
                
                <div className="position-relative mb-4 img-zoom-container" style={{ height: '300px' }}>
                  <img src={result.images[0]} alt={result.name} className="w-100 h-100 object-fit-cover" />
                </div>

                <p className="text-muted mb-4 fs-5">
                  Based on your preference for <strong className="text-offwhite">{priority}</strong> and <strong className="text-offwhite">{driving}</strong> driving, the {result.name} offers the ultimate balance of power, design, and capability at <strong className="text-bronze">${result.price.toLocaleString()}</strong>.
                </p>

                <div className="d-flex justify-content-center gap-3">
                  <button onClick={() => onSelectVehicle(result)} className="btn btn-bronze d-inline-flex align-items-center gap-2">
                    <span>Explore {result.name}</span>
                    <ArrowRight size={18} />
                  </button>
                  <button onClick={handleReset} className="btn btn-outline-custom d-inline-flex align-items-center gap-2">
                    <RotateCcw size={16} />
                    <span>Retake Quiz</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}


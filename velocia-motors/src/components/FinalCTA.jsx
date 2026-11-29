import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA({ onViewInventory, onBookTestDrive }) {
  return (
    <section className="position-relative py-5 overflow-hidden text-center bg-graphite border-top border-secondary">
      <div className="position-absolute inset-0 opacity-30">
        <img 
          src="https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=2000&q=80" 
          alt="Vélocia" 
          className="w-100 h-100 object-fit-cover"
        />
      </div>

      <div className="container position-relative z-1 px-4 px-lg-5 py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-3">Begin Your Journey</span>
            <h2 className="display-3 font-display fw-bold text-offwhite mb-4">Your Next Drive Starts Here.</h2>
            <p className="text-muted mb-5 fs-5">Experience uncompromising luxury, performance, and electric power. Connect with our concierge or explore the inventory today.</p>

            <div className="d-flex flex-wrap justify-content-center gap-3">
              <button onClick={onViewInventory} className="btn btn-bronze d-inline-flex align-items-center gap-2">
                <span>Explore Inventory</span>
                <ArrowRight size={18} />
              </button>
              <button onClick={onBookTestDrive} className="btn btn-outline-custom">
                Book a Test Drive
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


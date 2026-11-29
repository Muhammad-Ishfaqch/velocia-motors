import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';

export default function Hero({ onExplore, onBookTestDrive }) {
  return (
    <section id="home" className="position-relative min-vh-100 d-flex align-items-center overflow-hidden pt-5">
      {/* Background Cinematic Image with Dark Overlay */}
      <div className="position-absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=2000&q=90" 
          alt="Vélocia Aurelis Flagship" 
          className="w-100 h-100 object-fit-cover"
        />
        <div className="position-absolute inset-0 hero-bg-overlay"></div>
      </div>

      <div className="container position-relative z-1 px-4 px-lg-5 py-5">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="mb-3 d-inline-flex align-items-center gap-2 px-3 py-1 bg-dark border border-secondary text-bronze text-xs font-mono uppercase tracking-widest">
              <span>Flagship Model</span>
              <span className="text-offwhite">•</span>
              <span>VÉLOCIA AURELIS</span>
            </div>
            
            <h1 className="display-3 display-lg-1 font-display fw-bold text-offwhite mb-4 lh-tight">
              Performance,<br />
              <span className="text-bronze">Reimagined.</span>
            </h1>

            <p className="lead text-muted mb-5 fs-5" style={{ maxWidth: '540px' }}>
              Precision engineering meets uncompromising design. Experience the pinnacle of automotive craftsmanship and electric power.
            </p>

            <div className="d-flex flex-wrap gap-3 align-items-center">
              <button onClick={onExplore} className="btn btn-bronze d-inline-flex align-items-center gap-2">
                <span>Explore AURELIS</span>
                <ArrowRight size={18} />
              </button>
              <button onClick={onBookTestDrive} className="btn btn-outline-custom">
                Book a Test Drive
              </button>
            </div>
          </div>
        </div>

        {/* Floating Spec Bar at Bottom of Hero */}
        <div className="row mt-5 pt-lg-5">
          <div className="col-lg-10">
            <div className="row g-3 p-4 hero-spec-bar border border-secondary">
              <div className="col-6 col-md-3 border-end border-secondary">
                <span className="text-muted text-xs uppercase tracking-wider d-block font-mono">Power Output</span>
                <span className="fs-3 font-display fw-bold text-offwhite">750 <span className="text-bronze fs-5">HP</span></span>
              </div>
              <div className="col-6 col-md-3 border-end border-secondary">
                <span className="text-muted text-xs uppercase tracking-wider d-block font-mono">Acceleration</span>
                <span className="fs-3 font-display fw-bold text-offwhite">3.2<span className="text-bronze fs-5">s</span> <span className="text-xs text-muted font-sans fw-normal">0-100 km/h</span></span>
              </div>
              <div className="col-6 col-md-3 border-end border-secondary">
                <span className="text-muted text-xs uppercase tracking-wider d-block font-mono">Drive Train</span>
                <span className="fs-3 font-display fw-bold text-offwhite">AWD <span className="text-xs text-muted font-sans fw-normal">Torque Vectoring</span></span>
              </div>
              <div className="col-6 col-md-3">
                <span className="text-muted text-xs uppercase tracking-wider d-block font-mono">Electric Range</span>
                <span className="fs-3 font-display fw-bold text-offwhite">620 <span className="text-bronze fs-5">km</span></span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}


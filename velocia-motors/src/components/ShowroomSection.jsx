import React from 'react';

export default function ShowroomSection() {
  return (
    <section id="experience-section" className="py-5 bg-graphite">
      <div className="container px-4 px-lg-5 py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">Immersive Architecture</span>
            <h2 className="display-4 font-display fw-bold text-offwhite mb-4">Experience It In Person.</h2>
            <p className="text-muted mb-4">Our architectural showrooms are designed as temples of modern automotive art. Enjoy private consultation rooms, bespoke espresso bars, and dedicated delivery suites.</p>

            <div className="row g-4 font-mono text-sm text-offwhite">
              <div className="col-6">
                <span className="text-bronze fw-bold fs-3 font-display d-block mb-1">01</span>
                Private Consultation Suites
              </div>
              <div className="col-6">
                <span className="text-bronze fw-bold fs-3 font-display d-block mb-1">02</span>
                Dedicated Vehicle Specialist
              </div>
              <div className="col-6">
                <span className="text-bronze fw-bold fs-3 font-display d-block mb-1">03</span>
                Private Test Circuit Access
              </div>
              <div className="col-6">
                <span className="text-bronze fw-bold fs-3 font-display d-block mb-1">04</span>
                Red-Carpet Delivery Suite
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="position-relative img-zoom-container" style={{ height: '420px' }}>
              <img 
                src="https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=80" 
                alt="Vélocia Showroom" 
                className="w-100 h-100 object-fit-cover border border-secondary"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


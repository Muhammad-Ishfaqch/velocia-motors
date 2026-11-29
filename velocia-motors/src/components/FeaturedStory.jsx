import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function FeaturedStory({ onReadStory }) {
  return (
    <section className="py-5 bg-dark border-top border-secondary">
      <div className="container px-4 px-lg-5 py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">Editorial Spotlight</span>
            <h2 className="display-3 font-display fw-bold text-offwhite mb-4">Inside the AURELIS</h2>
            <p className="text-muted mb-4 fs-5">
              An intimate look at the aerodynamic wind-tunnel testing, hand-stitched interior hides, and dual-motor torque vectoring that makes the Aurelis GT an icon of modern engineering.
            </p>
            <div className="d-flex gap-4 font-mono text-xs text-muted mb-4">
              <div><strong className="text-offwhite d-block">Design</strong> Sculpted Carbon</div>
              <div><strong className="text-offwhite d-block">Engineering</strong> Solid-State EV</div>
              <div><strong className="text-offwhite d-block">Performance</strong> 750 Horsepower</div>
            </div>
            <button className="btn btn-outline-custom d-inline-flex align-items-center gap-2" onClick={onReadStory}>
              <span>Read the Full Story</span>
              <ArrowRight size={18} />
            </button>
          </div>
          <div className="col-lg-6">
            <div className="position-relative img-zoom-container" style={{ height: '420px' }}>
              <img 
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80" 
                alt="Inside the Aurelis" 
                className="w-100 h-100 object-fit-cover border border-secondary"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


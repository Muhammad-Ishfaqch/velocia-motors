import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

export default function ShowroomLocation() {
  return (
    <section className="py-5 bg-dark border-top border-secondary">
      <div className="container px-4 px-lg-5 py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">Global Flagships</span>
            <h2 className="display-4 font-display fw-bold text-offwhite mb-4">Visit VÉLOCIA</h2>
            
            <div className="space-y-4 font-mono text-sm mb-5 text-muted">
              <div className="d-flex align-items-start gap-3 mb-3">
                <MapPin size={20} className="text-bronze flex-shrink-0 mt-1" />
                <div>
                  <strong className="text-offwhite d-block font-sans fs-6">Beverly Hills Flagship Atelier</strong>
                  9450 Wilshire Blvd, Beverly Hills, CA 90212
                </div>
              </div>
              <div className="d-flex align-items-start gap-3 mb-3">
                <Clock size={20} className="text-bronze flex-shrink-0 mt-1" />
                <div>
                  <strong className="text-offwhite d-block font-sans fs-6">Opening Hours</strong>
                  Monday – Saturday: 9:00 AM – 7:00 PM (By Private Appointment)
                </div>
              </div>
              <div className="d-flex align-items-start gap-3">
                <Phone size={20} className="text-bronze flex-shrink-0 mt-1" />
                <div>
                  <strong className="text-offwhite d-block font-sans fs-6">Direct Concierge</strong>
                  +1 (800) 555-VELOCIA
                </div>
              </div>
            </div>

            <button
              className="btn btn-bronze"
              onClick={() => window.open('https://www.google.com/maps/search/?api=1&query=9450+Wilshire+Blvd+Beverly+Hills+CA+90212', '_blank', 'noopener,noreferrer')}
            >
              Get Directions
            </button>
          </div>

          <div className="col-lg-6">
            {/* Map-style visual representation */}
            <div className="p-4 bg-graphite border border-secondary text-center position-relative overflow-hidden" style={{ height: '360px' }}>
              <div className="position-absolute inset-0 opacity-40">
                <img src="https://images.unsplash.com/photo-1524813686514-a57563d77840?auto=format&fit=crop&w=1200&q=80" alt="Map" className="w-100 h-100 object-fit-cover" />
              </div>
              <div className="position-relative z-1 d-flex flex-column align-items-center justify-content-center h-100">
                <div className="p-3 bg-graphite/90 border border-bronze shadow-lg">
                  <MapPin size={32} className="text-bronze mb-2 mx-auto" />
                  <span className="font-display fw-bold text-offwhite d-block">VÉLOCIA BEVERLY HILLS</span>
                  <span className="text-muted font-mono text-xs">Flagship Showroom & Test Circuit</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


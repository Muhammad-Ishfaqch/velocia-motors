import React from 'react';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Lord Julian Vance",
      location: "London, UK",
      vehicle: "VÉLOCIA Aurelis GT",
      quote: "The level of craftsmanship and acceleration on the Aurelis GT rivals hypercars twice its price. Vélocia Motors delivered an unforgettable white-glove handover."
    },
    {
      name: "Sophia Sterling",
      location: "Beverly Hills, CA",
      vehicle: "VÉLOCIA Vento S",
      quote: "Absolute discretion and pristine professionalism. The consultation suite and personal vehicle specialist made acquiring my Vento S effortless."
    },
    {
      name: "Marcus Aurelius Chen",
      location: "Singapore",
      vehicle: "VÉLOCIA Elysian E",
      quote: "Whisper-quiet electric luxury with incredible range. Vélocia is defining what the future of high-end motoring should feel like."
    }
  ];

  return (
    <section className="py-5 bg-graphite border-top border-secondary">
      <div className="container px-4 px-lg-5 py-5">
        <div className="text-center mb-5">
          <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">Client Testimonials</span>
          <h2 className="display-4 font-display fw-bold text-offwhite">Words From Our Patrons</h2>
        </div>

        <div className="row g-4">
          {reviews.map((rev, idx) => (
            <div key={idx} className="col-md-4">
              <div className="p-4 p-lg-5 bg-dark border border-secondary h-100 d-flex flex-column justify-content-between">
                <div>
                  <Quote size={32} className="text-bronze mb-4" />
                  <p className="text-muted fst-italic mb-4 fs-6">"{rev.quote}"</p>
                </div>
                <div className="pt-3 border-top border-secondary font-mono">
                  <span className="d-block font-display fw-bold text-offwhite fs-6">{rev.name}</span>
                  <span className="text-bronze text-xs">{rev.vehicle} • {rev.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


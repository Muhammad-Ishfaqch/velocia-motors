import React from 'react';

export default function ExperienceTimeline() {
  const steps = [
    { title: "DISCOVER", desc: "Explore our digital showroom or consult with a specialist." },
    { title: "CONFIGURE", desc: "Personalize exterior paints, wheels, and bespoke packages." },
    { title: "TEST DRIVE", desc: "Schedule a private test drive at our circuit or residence." },
    { title: "PURCHASE", desc: "Transparent financing or seamless cash wire settlement." },
    { title: "DELIVERY", desc: "Red-carpet handover in our private delivery lounge." },
  ];

  return (
    <section className="py-5 bg-graphite">
      <div className="container px-4 px-lg-5 py-5">
        <div className="text-center mb-5">
          <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">Seamless Journey</span>
          <h2 className="display-4 font-display fw-bold text-offwhite">Customer Experience Timeline</h2>
        </div>

        <div className="row g-4">
          {steps.map((step, idx) => (
            <div key={idx} className="col">
              <div className="p-4 bg-dark border border-secondary h-100 text-center">
                <span className="text-bronze font-mono text-xs fw-bold d-block mb-2">0{idx + 1}</span>
                <h4 className="font-display fw-bold text-offwhite fs-6 mb-2">{step.title}</h4>
                <p className="text-muted text-xs m-0">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


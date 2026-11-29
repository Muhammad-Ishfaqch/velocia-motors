import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: "How do I schedule a private test drive?",
      a: "You can schedule a private test drive directly through our test-drive booking interface or by contacting your dedicated vehicle specialist. We offer private circuit testing and home delivery for test drives."
    },
    {
      q: "Are the vehicles customizable?",
      a: "Yes. Every Vélocia model can be tailored via our interactive vehicle configurator or in consultation with our atelier design team for bespoke exterior paints and interior leathers."
    },
    {
      q: "What financing and leasing options are available?",
      a: "We offer bespoke financial structuring, competitive leasing rates, and confidential cash wire settlements through Vélocia Financial Services."
    },
    {
      q: "What warranty coverage is included?",
      a: "All Vélocia vehicles include a comprehensive 5-year unlimited mileage bumper-to-bumper warranty along with 8-year battery and powertrain coverage."
    }
  ];

  return (
    <section className="py-5 bg-graphite border-top border-secondary">
      <div className="container px-4 px-lg-5 py-5" style={{ maxWidth: '900px' }}>
        <div className="text-center mb-5">
          <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">Common Inquiries</span>
          <h2 className="display-4 font-display fw-bold text-offwhite">Frequently Asked Questions</h2>
        </div>

        <div className="accordion-custom">
          {faqs.map((faq, idx) => (
            <div key={idx} className="mb-3 bg-dark border border-secondary">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-100 p-4 bg-transparent border-0 text-start d-flex justify-content-between align-items-center text-offwhite font-display fw-bold fs-6"
              >
                <span>{faq.q}</span>
                {openIdx === idx ? <ChevronUp size={20} className="text-bronze" /> : <ChevronDown size={20} className="text-muted" />}
              </button>
              {openIdx === idx && (
                <div className="px-4 pb-4 text-muted font-sans text-sm border-top border-secondary pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// import React from 'react';
// import { Award, ShieldCheck, UserCheck, Sparkles } from 'lucide-react';

// export default function WhyVelocia() {
//   const props = [
//     { num: "01", title: "Curated Inventory", desc: "Every vehicle undergoes a rigorous 250-point inspection by master technicians.", icon: Award },
//     { num: "02", title: "Transparent Pricing", desc: "Zero hidden dealer markups. Absolute clarity from inquiry to delivery.", icon: ShieldCheck },
//     { num: "03", title: "Personal Vehicle Specialists", desc: "A dedicated concierge manages your ownership journey from start to finish.", icon: UserCheck },
//     { num: "04", title: "Premium Ownership Experience", desc: "Enjoy VIP track days, global concierge services, and bespoke maintenance.", icon: Sparkles },
//   ];

//   return (
//     <section id="why-velocia" className="py-5 bg-dark border-top border-bottom border-secondary">
//       <div className="container px-4 px-lg-5 py-5">
//         <div className="text-center mb-5">
//           <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">The Vélocia Standard</span>
//           <h2 className="display-4 font-display fw-bold text-offwhite">Why VÉLOCIA</h2>
//         </div>

//         <div className="row g-4">
//           {props.map((p, idx) => {
//             const Icon = p.icon;
//             return (
//               <div key={idx} className="col-md-6 col-lg-3">
//                 <div className="p-4 bg-graphite border border-secondary h-100 d-flex flex-column justify-content-between">
//                   <div>
//                     <div className="d-flex justify-content-between align-items-center mb-4">
//                       <span className="text-bronze font-mono fs-3 fw-bold font-display">{p.num}</span>
//                       <Icon size={24} className="text-muted" />
//                     </div>
//                     <h3 className="fs-5 font-display fw-bold text-offwhite mb-3">{p.title}</h3>
//                     <p className="text-muted text-sm m-0">{p.desc}</p>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

import React from 'react';
import { Award, ShieldCheck, UserCheck, Sparkles, Car, CalendarCheck, Banknote } from 'lucide-react';

// Edit the copy below to match the real business (location, founding year, brands, etc.).
const WHAT_WE_DO = [
  { icon: Car, title: 'Curated inventory', desc: 'Hand-selected performance and luxury vehicles, each inspected before it is listed.' },
  { icon: CalendarCheck, title: 'Private viewings & test drives', desc: 'Book online, on your schedule, and see the car with a specialist beside you.' },
  { icon: Banknote, title: 'Clear financing', desc: 'Straightforward options, explained up front, so there are no surprises at signing.' },
];

// These figures come straight from the promises made in the cards below.
const FACTS = [
  { value: '250', label: 'point inspection on every vehicle' },
  { value: '0', label: 'hidden dealer markups' },
  { value: '1', label: 'dedicated specialist, start to finish' },
];

const REASONS = [
  { num: '01', title: 'Curated Inventory', desc: 'Every vehicle undergoes a rigorous 250-point inspection by master technicians.', icon: Award },
  { num: '02', title: 'Transparent Pricing', desc: 'Zero hidden dealer markups. Absolute clarity from inquiry to delivery.', icon: ShieldCheck },
  { num: '03', title: 'Personal Vehicle Specialists', desc: 'A dedicated concierge manages your ownership journey from start to finish.', icon: UserCheck },
  { num: '04', title: 'Premium Ownership Experience', desc: 'Enjoy VIP track days, global concierge services, and bespoke maintenance.', icon: Sparkles },
];

// Keeps each section's heading visible below the fixed navbar when the navbar scrolls to it.
const SCROLL_OFFSET = { scrollMarginTop: 'calc(var(--navbar-height, 64px) + 32px)' };

export default function WhyVelocia() {
  return (
    <>
      {/* ---------------------------------------------------------------- About the company */}
      <section id="about" aria-labelledby="about-title" className="pt-5 bg-dark border-top border-secondary" style={SCROLL_OFFSET}>
        <div className="container px-4 px-lg-5 py-5">
          <div className="row g-5 align-items-center">
            <div className="col-lg-7">
              <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">About Vélocia Motors</span>
              <h2 id="about-title" className="display-5 font-display fw-bold text-offwhite mb-4">
                A modern home for exceptional cars
              </h2>
              <p className="text-muted fs-5 mb-3">
                Vélocia Motors is a premium vehicle dealership for drivers who want a performance or luxury car without the usual
                dealership friction. We choose every vehicle by hand, inspect it thoroughly, and price it openly.
              </p>
              <p className="text-muted mb-4">
                From your first inquiry to the day you collect the keys, one dedicated specialist guides you: answering questions,
                arranging a private viewing, explaining your financing options and organising delivery. Buying an exceptional car
                should feel as good as driving one.
              </p>

              <ul className="list-unstyled m-0">
                {WHAT_WE_DO.map(({ icon: Icon, title, desc }) => (
                  <li key={title} className="d-flex gap-3 mb-3">
                    <Icon size={22} className="text-bronze flex-shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <strong className="text-offwhite d-block">{title}</strong>
                      <span className="text-muted text-sm">{desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-lg-5">
              <div className="row g-3">
                {FACTS.map(f => (
                  <div className="col-12" key={f.label}>
                    <div className="p-4 bg-graphite border border-secondary d-flex align-items-center gap-4">
                      <span className="text-bronze font-display fw-bold display-5 lh-1">{f.value}</span>
                      <span className="text-offwhite">{f.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Why choose us */}
      <section id="why-velocia" aria-labelledby="why-title" className="pb-5 bg-dark border-bottom border-secondary" style={SCROLL_OFFSET}>
        <div className="container px-4 px-lg-5 py-5">
          <div className="text-center mb-5">
            <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">The Vélocia Standard</span>
            <h2 id="why-title" className="display-4 font-display fw-bold text-offwhite">Why choose VÉLOCIA Motors</h2>
            <p className="text-muted mx-auto mt-3" style={{ maxWidth: 640 }}>
              Four commitments that shape every car we sell and every conversation we have.
            </p>
          </div>

          <div className="row g-4">
            {REASONS.map(({ num, title, desc, icon: Icon }) => (
              <div key={num} className="col-md-6 col-lg-3">
                <div className="p-4 bg-graphite border border-secondary h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <span className="text-bronze font-mono fs-3 fw-bold font-display">{num}</span>
                      <Icon size={24} className="text-muted" aria-hidden="true" />
                    </div>
                    <h3 className="fs-5 font-display fw-bold text-offwhite mb-3">{title}</h3>
                    <p className="text-muted text-sm m-0">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
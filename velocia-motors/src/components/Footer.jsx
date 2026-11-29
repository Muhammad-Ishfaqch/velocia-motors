import React from 'react';

export default function Footer({ onNavigate, vehicles = [], onSelectVehicle, onScrollToFinance, onScrollToTestDrive, onScrollToShowroom }) {
  const modelLinks = ['Aurelis GT', 'Raven X', 'Vento S', 'Elysian E'];

  const goToModel = (name) => {
    const vehicle = vehicles.find(v => v.name === name);
    if (vehicle && onSelectVehicle) {
      onSelectVehicle(vehicle);
    } else {
      // Fall back to the full inventory if that exact model isn't loaded
      // (e.g. a live backend swapped out the static demo dataset).
      onNavigate('inventory');
    }
  };

  return (
    <footer className="bg-graphite border-top border-secondary py-5 text-muted font-mono text-xs">
      <div className="container px-4 px-lg-5 py-4">
        <div className="row g-5 mb-5">
          <div className="col-lg-3">
            <a className="d-flex align-items-center text-offwhite fw-bold fs-4 text-decoration-none mb-3" href="#home" onClick={(e) => {e.preventDefault(); onNavigate('home');}}>
              <span className="text-bronze me-2 font-display fs-3">V</span>
              <span className="font-display tracking-widest uppercase">VÉLOCIA</span>
            </a>
            <p className="text-muted font-sans text-sm mb-4">Drive What Defines You. Uncompromising luxury, performance, and electric automotive engineering.</p>
            <div className="text-offwhite font-sans text-xs">© 2026 VÉLOCIA MOTORS INC. ALL RIGHTS RESERVED.</div>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h5 className="font-display fw-bold text-offwhite text-xs uppercase tracking-widest mb-3">Models</h5>
            <ul className="list-unstyled space-y-2">
              {modelLinks.map(name => (
                <li key={name}>
                  <button onClick={() => goToModel(name)} className="btn btn-link text-muted p-0 text-decoration-none text-xs">{name}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h5 className="font-display fw-bold text-offwhite text-xs uppercase tracking-widest mb-3">Showroom</h5>
            <ul className="list-unstyled space-y-2">
              <li><button onClick={() => onNavigate('inventory')} className="btn btn-link text-muted p-0 text-decoration-none text-xs">Full Inventory</button></li>
              <li><button onClick={onScrollToShowroom} className="btn btn-link text-muted p-0 text-decoration-none text-xs">Private Atelier</button></li>
              <li><button onClick={onScrollToFinance} className="btn btn-link text-muted p-0 text-decoration-none text-xs">Financing</button></li>
              <li><button onClick={onScrollToTestDrive} className="btn btn-link text-muted p-0 text-decoration-none text-xs">Test Drive</button></li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h5 className="font-display fw-bold text-offwhite text-xs uppercase tracking-widest mb-3">Customer Care</h5>
            <ul className="list-unstyled space-y-2">
              <li><span className="text-muted">Concierge Support</span></li>
              <li><span className="text-muted">Global Delivery</span></li>
              <li><span className="text-muted">Maintenance Plan</span></li>
              <li><span className="text-muted">Trade-In Valuation</span></li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-3">
            <h5 className="font-display fw-bold text-offwhite text-xs uppercase tracking-widest mb-3">Legal & Privacy</h5>
            <ul className="list-unstyled space-y-2">
              <li><span className="text-muted">Privacy Policy</span></li>
              <li><span className="text-muted">Terms of Service</span></li>
              <li><span className="text-muted">Cookie Preferences</span></li>
              <li><span className="text-muted">Investor Relations</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-4 border-top border-secondary d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div className="d-flex flex-wrap align-items-center gap-3">
            <span className="text-muted">Fiverr Professional Project — Vélocia Motors </span>
            <span className="text-muted d-none d-md-inline">•</span>
            <span className="text-bronze">Made by Muhammad Ishfaq</span>
          </div>
          <div className="d-flex gap-4">
            <span className="text-offwhite" title="Social channels coming soon">Instagram</span>
            <span className="text-offwhite" title="Social channels coming soon">LinkedIn</span>
            <span className="text-offwhite" title="Social channels coming soon">YouTube</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

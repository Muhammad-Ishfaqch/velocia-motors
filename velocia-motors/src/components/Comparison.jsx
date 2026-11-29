import React from 'react';
import { X, SlidersHorizontal, Check } from 'lucide-react';

export default function Comparison({ compareList, onRemoveCompare, onClearCompare, onSelectVehicle }) {
  if (compareList.length === 0) {
    return (
      <div className="py-5 bg-graphite text-center" style={{ minHeight: '80vh', paddingTop: 'calc(var(--navbar-height) + 60px)' }}>
        <div className="container px-4 px-lg-5 py-5 bg-dark border border-secondary" style={{ maxWidth: '600px' }}>
          <SlidersHorizontal size={48} className="text-bronze mb-3" />
          <h2 className="font-display fw-bold text-offwhite mb-3">Vehicle Comparison</h2>
          <p className="text-muted mb-4">You have not selected any vehicles to compare yet. Browse our inventory and click the compare icon on any vehicle card.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-5 bg-graphite" style={{ minHeight: '100vh', paddingTop: 'calc(var(--navbar-height) + 40px)' }}>
      <div className="container px-4 px-lg-5 py-5">
        <div className="d-flex justify-content-between align-items-end mb-5">
          <div>
            <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">Side-by-Side Analysis</span>
            <h1 className="display-4 font-display fw-bold text-offwhite">Vehicle Comparison.</h1>
          </div>
          <button onClick={onClearCompare} className="btn btn-outline-custom text-xs">
            Clear All Comparison
          </button>
        </div>

        <div className="table-responsive bg-dark border border-secondary p-4">
          <table className="table table-dark table-borderless align-middle m-0">
            <thead>
              <tr>
                <th className="text-muted font-mono uppercase text-xs" style={{ width: '200px' }}>Specification</th>
                {compareList.map(v => (
                  <th key={v.id} className="text-center" style={{ minWidth: '240px' }}>
                    <div className="position-relative mb-2 img-zoom-container" style={{ height: '140px' }}>
                      <img src={v.images[0]} alt={v.name} className="w-100 h-100 object-fit-cover" />
                      <button 
                        onClick={() => onRemoveCompare(v.id)}
                        className="position-absolute top-0 end-0 m-2 btn btn-sm btn-dark bg-graphite/90 text-offwhite border border-secondary"
                        title="Remove"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <span className="d-block font-display fw-bold text-offwhite fs-5">{v.name}</span>
                    <span className="text-bronze font-mono text-sm">${v.price.toLocaleString()}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="font-mono text-sm">
              <tr className="border-top border-secondary">
                <td className="text-muted uppercase">Category</td>
                {compareList.map(v => <td key={v.id} className="text-center text-offwhite">{v.category}</td>)}
              </tr>
              <tr className="border-top border-secondary">
                <td className="text-muted uppercase">Model Year</td>
                {compareList.map(v => <td key={v.id} className="text-center text-offwhite">{v.year}</td>)}
              </tr>
              <tr className="border-top border-secondary">
                <td className="text-muted uppercase">Power Output</td>
                {compareList.map(v => <td key={v.id} className="text-center text-bronze fw-bold">{v.power}</td>)}
              </tr>
              <tr className="border-top border-secondary">
                <td className="text-muted uppercase">Torque</td>
                {compareList.map(v => <td key={v.id} className="text-center text-offwhite">{v.torque}</td>)}
              </tr>
              <tr className="border-top border-secondary">
                <td className="text-muted uppercase">0–100 km/h</td>
                {compareList.map(v => <td key={v.id} className="text-center text-offwhite fw-bold">{v.acceleration}</td>)}
              </tr>
              <tr className="border-top border-secondary">
                <td className="text-muted uppercase">Top Speed</td>
                {compareList.map(v => <td key={v.id} className="text-center text-offwhite">{v.topSpeed}</td>)}
              </tr>
              <tr className="border-top border-secondary">
                <td className="text-muted uppercase">Fuel / EV Type</td>
                {compareList.map(v => <td key={v.id} className="text-center text-offwhite">{v.fuelType}</td>)}
              </tr>
              <tr className="border-top border-secondary">
                <td className="text-muted uppercase">Drive Type</td>
                {compareList.map(v => <td key={v.id} className="text-center text-offwhite">{v.drive}</td>)}
              </tr>
              <tr className="border-top border-secondary">
                <td className="text-muted uppercase">Range</td>
                {compareList.map(v => <td key={v.id} className="text-center text-offwhite">{v.range || 'N/A'}</td>)}
              </tr>
              <tr className="border-top border-secondary">
                <td className="text-muted uppercase">Cargo Capacity</td>
                {compareList.map(v => <td key={v.id} className="text-center text-offwhite">{v.cargoCapacity}</td>)}
              </tr>
              <tr className="border-top border-secondary">
                <td></td>
                {compareList.map(v => (
                  <td key={v.id} className="text-center pt-3">
                    <button onClick={() => onSelectVehicle(v)} className="btn btn-sm btn-outline-custom w-100">
                      View Details
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


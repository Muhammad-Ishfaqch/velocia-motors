import React from 'react';
import { ArrowRight, SlidersHorizontal } from 'lucide-react';

export default function VehicleCard({ vehicle, onSelect, onCompare, isCompared }) {
  return (
    <div className="velocia-card h-100 d-flex flex-column">
      <div className="position-relative img-zoom-container" style={{ height: '260px' }}>
        <img 
          src={vehicle.images[0]} 
          alt={vehicle.name} 
          className="w-100 h-100 object-fit-cover"
        />
        <div className="position-absolute top-0 start-0 m-3">
          <span className="badge bg-graphite text-offwhite border border-secondary px-3 py-2 text-xs uppercase font-mono">
            {vehicle.category}
          </span>
        </div>
        <div className="position-absolute top-0 end-0 m-3">
          <button 
            onClick={(e) => { e.stopPropagation(); onCompare(vehicle); }}
            className={`btn btn-sm ${isCompared ? 'btn-bronze' : 'btn-dark bg-graphite/85 text-offwhite border-secondary'}`}
            title="Compare Vehicle"
          >
            <SlidersHorizontal size={14} />
          </button>
        </div>
      </div>

      <div className="p-4 d-flex flex-column flex-grow-1 justify-content-between">
        <div>
          <div className="d-flex justify-content-between align-items-baseline mb-2">
            <span className="text-muted text-xs font-mono uppercase tracking-widest">{vehicle.brand} • {vehicle.year}</span>
            <span className="fs-5 font-display fw-bold text-bronze">${vehicle.price.toLocaleString()}</span>
          </div>
          <h3 className="fs-4 font-display fw-bold text-offwhite mb-3">{vehicle.name}</h3>
          
          <div className="row g-2 py-3 border-top border-bottom border-secondary mb-3 text-xs font-mono text-muted">
            <div className="col-4">
              <span className="d-block text-offwhite fw-bold">{vehicle.power}</span> Power
            </div>
            <div className="col-4">
              <span className="d-block text-offwhite fw-bold">{vehicle.acceleration}</span> 0-100
            </div>
            <div className="col-4">
              <span className="d-block text-offwhite fw-bold">{vehicle.fuelType}</span> Type
            </div>
          </div>
        </div>

        <button 
          onClick={() => onSelect(vehicle)}
          className="btn btn-outline-custom w-100 d-flex align-items-center justify-content-center gap-2 py-2"
        >
          <span>View Details</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}


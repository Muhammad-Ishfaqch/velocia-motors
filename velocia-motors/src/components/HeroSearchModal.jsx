import React, { useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';

export default function HeroSearchModal({ vehicles, onClose, onSelectVehicle }) {
  const [query, setQuery] = useState('');

  const results = vehicles.filter(v => 
    v.name.toLowerCase().includes(query.toLowerCase()) || 
    v.category.toLowerCase().includes(query.toLowerCase()) ||
    v.fuelType.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="position-fixed inset-0 z-50 bg-graphite/95 d-flex flex-column p-4 p-lg-5" style={{ top: 0, left: 0, right: 0, bottom: 0, zIndex: 1060, backdropFilter: 'blur(16px)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="d-flex justify-content-between align-items-center mb-5 pt-4">
          <div className="d-flex align-items-center gap-3 w-100 me-4">
            <Search size={28} className="text-bronze" />
            <input 
              type="text" 
              autoFocus
              className="form-control fs-4 bg-transparent border-0 text-offwhite p-0 shadow-none" 
              placeholder="Search by model, category, or electric..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button onClick={onClose} className="btn btn-outline-custom text-xs">
            <X size={18} /> Close
          </button>
        </div>

        <div className="text-muted font-mono text-xs uppercase mb-3">
          Search Results ({results.length})
        </div>

        <div className="space-y-3" style={{ maxHeight: '60vh', overflowY: 'auto' }}>
          {results.map(v => (
            <div 
              key={v.id}
              onClick={() => { onSelectVehicle(v); onClose(); }}
              className="p-3 bg-dark border border-secondary d-flex justify-content-between align-items-center cursor-pointer transition-all hover:border-bronze mb-2"
              style={{ cursor: 'pointer' }}
            >
              <div className="d-flex align-items-center gap-3">
                <img src={v.images[0]} alt="" style={{ width: '60px', height: '40px' }} className="object-fit-cover" />
                <div>
                  <span className="font-display fw-bold text-offwhite d-block">{v.name}</span>
                  <span className="text-muted text-xs font-mono">{v.category} • {v.fuelType}</span>
                </div>
              </div>
              <div className="d-flex align-items-center gap-3">
                <span className="text-bronze font-mono fw-bold">${v.price.toLocaleString()}</span>
                <ArrowRight size={16} className="text-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


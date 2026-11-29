import React, { useState } from 'react';
import VehicleCard from './VehicleCard';

export default function VehicleGrid({ vehicles, onSelectVehicle, onToggleCompare, compareList, onViewAllInventory }) {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const categories = ['ALL', 'PERFORMANCE', 'LUXURY', 'ELECTRIC', 'SUV'];

  const filteredVehicles = activeCategory === 'ALL' 
    ? vehicles.slice(0, 6) 
    : vehicles.filter(v => v.category.toUpperCase() === activeCategory);

  return (
    <section className="py-5 bg-graphite">
      <div className="container px-4 px-lg-5 py-5">
        <div className="row align-items-end mb-5">
          <div className="col-lg-6">
            <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">Curated Showroom</span>
            <h2 className="display-4 font-display fw-bold text-offwhite">Find Your Drive.</h2>
          </div>
          <div className="col-lg-6 text-lg-end mt-4 mt-lg-0">
            <button 
              onClick={onViewAllInventory}
              className="btn btn-outline-custom"
            >
              View Full Inventory ({vehicles.length})
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="d-flex flex-wrap gap-2 mb-5 pb-3 border-bottom border-secondary">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`btn btn-sm px-4 py-2 font-mono uppercase tracking-wider ${activeCategory === cat ? 'btn-bronze' : 'btn-dark bg-dark text-muted border-secondary'}`}
              style={{ borderRadius: '0px' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Vehicles Grid */}
        <div className="row g-4">
          {filteredVehicles.map((vehicle) => (
            <div key={vehicle.id} className="col-md-6 col-lg-4">
              <VehicleCard 
                vehicle={vehicle} 
                onSelect={onSelectVehicle} 
                onCompare={onToggleCompare}
                isCompared={compareList.some(v => v.id === vehicle.id)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


import React, { useState, useEffect } from 'react';
import FilterBar from './FilterBar';
import VehicleCard from './VehicleCard';

export default function Inventory({ vehicles, initialCategory = 'ALL', onSelectVehicle, onToggleCompare, compareList }) {
  const [filters, setFilters] = useState({
    category: initialCategory,
    fuelType: 'ALL',
    maxPrice: 250000,
    sortBy: 'newest'
  });

  // Re-apply the requested category whenever it changes (e.g. clicking
  // "Electric" in the navbar while already on the Inventory page) so the
  // nav links stay meaningfully different from a plain "Inventory" click,
  // even though this component doesn't remount in that case.
  useEffect(() => {
    setFilters(f => ({ ...f, category: initialCategory }));
  }, [initialCategory]);

  const handleReset = () => {
    setFilters({
      category: 'ALL',
      fuelType: 'ALL',
      maxPrice: 250000,
      sortBy: 'newest'
    });
  };

  // Filter logic
  const filtered = vehicles.filter(v => {
    if (filters.category !== 'ALL' && v.category.toLowerCase() !== filters.category.toLowerCase()) return false;
    if (filters.fuelType !== 'ALL' && v.fuelType.toLowerCase() !== filters.fuelType.toLowerCase()) return false;
    if (v.price > filters.maxPrice) return false;
    return true;
  });

  // Sort logic
  const sorted = [...filtered].sort((a, b) => {
    if (filters.sortBy === 'price-asc') return a.price - b.price;
    if (filters.sortBy === 'price-desc') return b.price - a.price;
    if (filters.sortBy === 'power') return parseInt(b.power) - parseInt(a.power);
    return b.year - a.year; // newest
  });

  return (
    <section className="py-5 bg-graphite" style={{ minHeight: '100vh', paddingTop: 'calc(var(--navbar-height) + 40px)' }}>
      <div className="container px-4 px-lg-5 py-5">
        <div className="mb-5">
          <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">
            {filters.category === 'ALL' ? 'Exclusive Fleet' : `${filters.category} Collection`}
          </span>
          <h1 className="display-3 font-display fw-bold text-offwhite">
            {filters.category === 'ALL' ? 'Showroom Inventory.' : `${filters.category} Vehicles.`}
          </h1>
          <p className="text-muted">
            {filters.category === 'ALL'
              ? 'Browse our meticulously curated collection of world-class automobiles.'
              : `Explore our ${filters.category.toLowerCase()} lineup — filtered from the full showroom inventory.`}
          </p>
        </div>

        <FilterBar 
          filters={filters} 
          setFilters={setFilters} 
          totalCount={sorted.length} 
          onReset={handleReset} 
        />

        {sorted.length === 0 ? (
          <div className="text-center py-5 bg-dark border border-secondary p-5">
            <h3 className="font-display text-offwhite mb-3">No Vehicles Found</h3>
            <p className="text-muted mb-4">No vehicles match your precise filter criteria. Please adjust your filters or reset.</p>
            <button onClick={handleReset} className="btn btn-bronze">Reset All Filters</button>
          </div>
        ) : (
          <div className="row g-4">
            {sorted.map(vehicle => (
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
        )}
      </div>
    </section>
  );
}


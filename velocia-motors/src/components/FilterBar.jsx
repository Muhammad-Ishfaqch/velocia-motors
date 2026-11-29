import React from 'react';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';

export default function FilterBar({ filters, setFilters, totalCount, onReset }) {
  return (
    <div className="p-4 bg-dark border border-secondary mb-5">
      <div className="row align-items-center mb-4 pb-3 border-bottom border-secondary">
        <div className="col-md-6 d-flex align-items-center gap-2">
          <SlidersHorizontal size={20} className="text-bronze" />
          <h4 className="font-display fw-bold text-offwhite m-0">Inventory Filters</h4>
        </div>
        <div className="col-md-6 text-md-end mt-3 mt-md-0 d-flex align-items-center justify-content-md-end gap-3">
          <span className="text-bronze font-mono text-sm fw-bold">{totalCount} Vehicles Available</span>
          <button onClick={onReset} className="btn btn-sm btn-outline-custom d-inline-flex align-items-center gap-1 text-xs">
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      <div className="row g-3">
        {/* Category */}
        <div className="col-md-3">
          <label className="form-label text-xs font-mono uppercase text-muted">Body Type / Category</label>
          <select 
            className="form-select"
            value={filters.category}
            onChange={(e) => setFilters({...filters, category: e.target.value})}
          >
            <option value="ALL">All Categories</option>
            <option value="Performance">Performance</option>
            <option value="Luxury">Luxury</option>
            <option value="Electric">Electric</option>
            <option value="SUV">SUV</option>
          </select>
        </div>

        {/* Fuel Type */}
        <div className="col-md-3">
          <label className="form-label text-xs font-mono uppercase text-muted">Fuel / Power Type</label>
          <select 
            className="form-select"
            value={filters.fuelType}
            onChange={(e) => setFilters({...filters, fuelType: e.target.value})}
          >
            <option value="ALL">All Fuel Types</option>
            <option value="Electric">Electric</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Gasoline">Gasoline</option>
          </select>
        </div>

        {/* Max Price */}
        <div className="col-md-3">
          <label className="form-label text-xs font-mono uppercase text-muted">Max Price: ${filters.maxPrice.toLocaleString()}</label>
          <input 
            type="range" 
            className="form-range mt-2" 
            min="90000" 
            max="250000" 
            step="5000"
            value={filters.maxPrice}
            onChange={(e) => setFilters({...filters, maxPrice: Number(e.target.value)})}
          />
        </div>

        {/* Sorting */}
        <div className="col-md-3">
          <label className="form-label text-xs font-mono uppercase text-muted">Sort Order</label>
          <select 
            className="form-select"
            value={filters.sortBy}
            onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
          >
            <option value="newest">Newest Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="power">Highest Power</option>
          </select>
        </div>
      </div>
    </div>
  );
}


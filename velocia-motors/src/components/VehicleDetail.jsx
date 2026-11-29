import React, { useState } from 'react';
import VehicleGallery from './VehicleGallery';
import Configurator from './Configurator';
import { ArrowLeft, SlidersHorizontal, CheckCircle2, Shield, Zap } from 'lucide-react';

export default function VehicleDetail({ vehicle, onBack, onToggleCompare, isCompared, onBookTestDrive }) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="py-5 bg-graphite" style={{ minHeight: '100vh', paddingTop: 'calc(var(--navbar-height) + 40px)' }}>
      <div className="container px-4 px-lg-5 py-5">
        {/* Back Button */}
        <button 
          onClick={onBack} 
          className="btn btn-link text-offwhite text-decoration-none d-inline-flex align-items-center gap-2 mb-4 p-0 font-mono text-xs uppercase"
        >
          <ArrowLeft size={16} /> Back to Inventory
        </button>

        {/* Top Header */}
        <div className="row align-items-end mb-5">
          <div className="col-lg-8">
            <span className="text-bronze text-xs font-mono uppercase tracking-widest d-block mb-2">{vehicle.brand} • {vehicle.year} • {vehicle.category}</span>
            <h1 className="display-3 font-display fw-bold text-offwhite mb-2">{vehicle.name}</h1>
            <p className="text-muted fs-5 m-0">{vehicle.description}</p>
          </div>
          <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">
            <span className="text-muted text-xs font-mono d-block uppercase mb-1">Starting Price</span>
            <span className="display-4 font-display fw-bold text-bronze">${vehicle.price.toLocaleString()}</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="d-flex gap-4 border-bottom border-secondary mb-5">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`btn pb-3 rounded-0 font-display fw-bold text-uppercase tracking-wider fs-6 border-bottom border-3 ${activeTab === 'overview' ? 'text-bronze border-bronze' : 'text-muted border-transparent'}`}
          >
            Overview & Specs
          </button>
          <button 
            onClick={() => setActiveTab('configurator')}
            className={`btn pb-3 rounded-0 font-display fw-bold text-uppercase tracking-wider fs-6 border-bottom border-3 ${activeTab === 'configurator' ? 'text-bronze border-bronze' : 'text-muted border-transparent'}`}
          >
            Configurator & Pricing
          </button>
        </div>

        {activeTab === 'overview' ? (
          <div className="row g-5">
            {/* Left: Gallery */}
            <div className="col-lg-7">
              <VehicleGallery images={vehicle.images} vehicleName={vehicle.name} />
              
              {/* Features List */}
              <div className="p-4 bg-dark border border-secondary mt-4">
                <h4 className="font-display fw-bold text-offwhite mb-3 d-flex align-items-center gap-2">
                  <Shield size={20} className="text-bronze" /> Bespoke Features & Equipment
                </h4>
                <div className="row g-3">
                  {vehicle.features.map((feat, idx) => (
                    <div key={idx} className="col-md-6 d-flex align-items-center gap-2 text-sm text-muted">
                      <CheckCircle2 size={16} className="text-bronze flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering & How It Works */}
              <div className="p-4 bg-dark border border-secondary mt-4">
                <h4 className="font-display fw-bold text-offwhite mb-3 d-flex align-items-center gap-2">
                  <Zap size={20} className="text-bronze" /> Engineering & How It Works
                </h4>
                <p className="text-muted text-sm mb-4">
                  {vehicle.name} is built around a {vehicle.engine || 'high-performance powertrain'}
                  {vehicle.battery ? `, drawing from a ${vehicle.battery} pack` : ''} to deliver {vehicle.power} and {vehicle.torque} of torque
                  through a {vehicle.transmission?.toLowerCase() || 'precision-tuned'} transmission. Power reaches the road via
                  a {vehicle.drive} layout{vehicle.range ? `, with an estimated real-world range of ${vehicle.range} on a full charge` : ''}.
                </p>
                <div className="row g-3 text-sm">
                  <div className="col-md-6">
                    <span className="text-bronze fw-bold d-block font-mono text-xs uppercase mb-1">
                      {vehicle.drive === 'AWD' ? 'All-Wheel Drive Torque Vectoring' : 'Rear-Wheel Drive Balance'}
                    </span>
                    <span className="text-muted">
                      {vehicle.drive === 'AWD'
                        ? 'Torque is split independently between the front and rear axles in real time, sending more power to whichever wheels have the most grip — this is what lets the car put down explosive acceleration in the wet or on tight corners without losing traction.'
                        : 'Power is sent purely to the rear axle, which keeps the front wheels dedicated to steering only — the classic setup for the sharp, communicative handling enthusiasts favor.'}
                    </span>
                  </div>
                  <div className="col-md-6">
                    <span className="text-bronze fw-bold d-block font-mono text-xs uppercase mb-1">
                      {vehicle.fuelType === 'Electric' ? 'Instant Electric Torque' : vehicle.fuelType === 'Hybrid' ? 'Hybrid Power Delivery' : 'Combustion Power Delivery'}
                    </span>
                    <span className="text-muted">
                      {vehicle.fuelType === 'Electric'
                        ? 'Electric motors deliver their full torque the instant you press the accelerator — no gears to wait through — which is why the 0-100 time is so dramatic despite the car\u2019s weight.'
                        : vehicle.fuelType === 'Hybrid'
                        ? 'An electric motor fills in the low-end torque gap while the combustion engine takes over for sustained high-speed power, giving both instant response and long-range efficiency.'
                        : 'Power builds progressively as the engine revs, giving a more linear, engaging power delivery that rewards driver input through the transmission.'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Specifications & CTAs */}
            <div className="col-lg-5">
              <div className="p-4 bg-dark border border-secondary mb-4">
                <h4 className="font-display fw-bold text-offwhite mb-4">Technical Specifications</h4>
                
                <ul className="list-unstyled m-0 font-mono text-sm">
                  <li className="d-flex justify-content-between py-3 border-bottom border-secondary">
                    <span className="text-muted uppercase">Power Output</span>
                    <span className="text-offwhite fw-bold">{vehicle.power}</span>
                  </li>
                  <li className="d-flex justify-content-between py-3 border-bottom border-secondary">
                    <span className="text-muted uppercase">Torque</span>
                    <span className="text-offwhite fw-bold">{vehicle.torque}</span>
                  </li>
                  <li className="d-flex justify-content-between py-3 border-bottom border-secondary">
                    <span className="text-muted uppercase">Acceleration (0-100)</span>
                    <span className="text-offwhite fw-bold">{vehicle.acceleration}</span>
                  </li>
                  <li className="d-flex justify-content-between py-3 border-bottom border-secondary">
                    <span className="text-muted uppercase">Top Speed</span>
                    <span className="text-offwhite fw-bold">{vehicle.topSpeed}</span>
                  </li>
                  <li className="d-flex justify-content-between py-3 border-bottom border-secondary">
                    <span className="text-muted uppercase">Fuel / Battery Type</span>
                    <span className="text-offwhite fw-bold">{vehicle.fuelType}</span>
                  </li>
                  <li className="d-flex justify-content-between py-3 border-bottom border-secondary">
                    <span className="text-muted uppercase">Transmission</span>
                    <span className="text-offwhite fw-bold">{vehicle.transmission}</span>
                  </li>
                  <li className="d-flex justify-content-between py-3 border-bottom border-secondary">
                    <span className="text-muted uppercase">Drive Type</span>
                    <span className="text-offwhite fw-bold">{vehicle.drive}</span>
                  </li>
                  {vehicle.range && (
                    <li className="d-flex justify-content-between py-3 border-bottom border-secondary">
                      <span className="text-muted uppercase">Cruising Range</span>
                      <span className="text-offwhite fw-bold">{vehicle.range}</span>
                    </li>
                  )}
                  <li className="d-flex justify-content-between py-3">
                    <span className="text-muted uppercase">Cargo Capacity</span>
                    <span className="text-offwhite fw-bold">{vehicle.cargoCapacity}</span>
                  </li>
                </ul>

                <div className="mt-4 pt-4 border-top border-secondary d-grid gap-3">
                  <button onClick={onBookTestDrive} className="btn btn-bronze w-100 py-3">
                    Book a Test Drive
                  </button>
                  <button 
                    onClick={() => onToggleCompare(vehicle)}
                    className="btn btn-outline-custom w-100 d-flex align-items-center justify-content-center gap-2 py-3"
                  >
                    <SlidersHorizontal size={16} />
                    <span>{isCompared ? 'Remove from Compare' : 'Add to Compare'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <Configurator vehicle={vehicle} />
        )}
      </div>
    </div>
  );
}


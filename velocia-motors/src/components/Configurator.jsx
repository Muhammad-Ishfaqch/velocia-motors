import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Configurator({ vehicle }) {
  const { requireAuth } = useAuth();
  const [selectedColor, setSelectedColor] = useState(vehicle.colors[0]);
  const [selectedInterior, setSelectedInterior] = useState('Obsidian Nappa Leather');
  const [selectedWheels, setSelectedWheels] = useState('21-inch Forged Alloy');
  const [performancePackage, setPerformancePackage] = useState(false);
  const [carbonPackage, setCarbonPackage] = useState(false);

  // Pricing calculations
  const basePrice = vehicle.price;
  const perfCost = performancePackage ? 8500 : 0;
  const carbonCost = carbonPackage ? 12000 : 0;
  const wheelCost = selectedWheels.includes('Forged') ? 3500 : 0;
  const totalPrice = basePrice + perfCost + carbonCost + wheelCost;
  const [reserveMessage, setReserveMessage] = useState('');
  const submitReservation = async () => {
    try {
      const response = await api.configure(vehicle.id, [
        {category:'interior', name:selectedInterior.replace(/ \(.*/, '')},
        {category:'wheels', name:selectedWheels.replace(/ \(.*/, '')},
        ...(performancePackage ? [{category:'package',name:'Track Performance Package'}] : []),
        ...(carbonPackage ? [{category:'package',name:'Exterior Carbon Fiber Pack'}] : []),
      ]);
      setReserveMessage(`Configuration reserved at $${Math.round(response.data.total_price).toLocaleString()}.`);
    } catch (error) {
      if (error?.offline) {
        setReserveMessage(`Configuration reserved at $${Math.round(totalPrice).toLocaleString()}.`);
      } else {
        setReserveMessage(error?.message || 'Unable to reserve this configuration.');
      }
    }
  };
  const reserveBuild = () => requireAuth(submitReservation);

  return (
    <div className="row g-5">
      {/* Left: Live Visual Preview */}
      <div className="col-lg-7">
        <div className="p-4 bg-dark border border-secondary sticky-top" style={{ top: '100px' }}>
          <div className="position-relative mb-4 img-zoom-container" style={{ height: '380px' }}>
            <img 
              src={vehicle.images[0]} 
              alt={vehicle.name} 
              className="w-100 h-100 object-fit-cover"
            />
            <div className="position-absolute top-0 start-0 m-3 bg-graphite/90 p-2 border border-secondary">
              <span className="text-bronze font-mono text-xs uppercase">Live Configurator Preview</span>
            </div>
          </div>

          <div className="p-3 bg-graphite border border-secondary d-flex justify-content-between align-items-center">
            <div>
              <span className="text-muted text-xs font-mono uppercase d-block">Current Configuration</span>
              <span className="text-offwhite fw-bold font-display">{selectedColor.name} / {selectedWheels}</span>
            </div>
            <div className="text-end">
              <span className="text-muted text-xs font-mono uppercase d-block">Total Investment</span>
              <span className="fs-3 font-display fw-bold text-bronze">${totalPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Options Selector */}
      <div className="col-lg-5">
        <div className="p-4 bg-dark border border-secondary">
          <h3 className="font-display fw-bold text-offwhite mb-4 d-flex align-items-center gap-2">
            <Sparkles size={22} className="text-bronze" /> Build Your {vehicle.name}
          </h3>

          {/* Exterior Color */}
          <div className="mb-4 pb-4 border-bottom border-secondary">
            <label className="form-label text-xs font-mono uppercase text-muted mb-3">1. Exterior Paint</label>
            <div className="d-flex flex-wrap gap-3">
              {vehicle.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c)}
                  className={`btn p-2 d-flex align-items-center gap-2 border ${selectedColor.name === c.name ? 'border-bronze bg-graphite' : 'border-secondary bg-dark'}`}
                  style={{ borderRadius: '0px' }}
                >
                  <span className="d-inline-block rounded-circle border border-secondary" style={{ width: '20px', height: '20px', backgroundColor: c.hex }}></span>
                  <span className="text-offwhite text-xs font-mono">{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Interior Upholstery */}
          <div className="mb-4 pb-4 border-bottom border-secondary">
            <label className="form-label text-xs font-mono uppercase text-muted mb-3">2. Interior Upholstery</label>
            <select 
              className="form-select"
              value={selectedInterior}
              onChange={(e) => setSelectedInterior(e.target.value)}
            >
              <option value="Obsidian Nappa Leather">Obsidian Nappa Leather (Included)</option>
              <option value="Cognac Brown Semi-Aniline (+$4,200)">Cognac Brown Semi-Aniline (+$4,200)</option>
              <option value="Artic White Vegan Alcantara (+$5,100)">Artic White Vegan Alcantara (+$5,100)</option>
            </select>
          </div>

          {/* Wheels */}
          <div className="mb-4 pb-4 border-bottom border-secondary">
            <label className="form-label text-xs font-mono uppercase text-muted mb-3">3. Wheel Design</label>
            <select 
              className="form-select"
              value={selectedWheels}
              onChange={(e) => setSelectedWheels(e.target.value)}
            >
              <option value="20-inch Aeroflow Alloy">20-inch Aeroflow Alloy (Included)</option>
              <option value="21-inch Forged Alloy">21-inch Forged Alloy (+$3,500)</option>
              <option value="22-inch Monoblock Satin Bronze (+$6,200)">22-inch Monoblock Satin Bronze (+$6,200)</option>
            </select>
          </div>

          {/* Performance & Carbon Packages */}
          <div className="mb-4 pb-4 border-bottom border-secondary">
            <label className="form-label text-xs font-mono uppercase text-muted mb-3">4. Bespoke Packages</label>
            
            <div className="form-check mb-3 p-3 bg-graphite border border-secondary">
              <input 
                type="checkbox" 
                className="form-check-input" 
                id="perfPkg"
                checked={performancePackage}
                onChange={(e) => setPerformancePackage(e.target.checked)}
              />
              <label className="form-check-label text-offwhite text-sm ms-2 cursor-pointer w-100" htmlFor="perfPkg">
                <span className="fw-bold d-block font-display">Track Performance Package (+$8,500)</span>
                <span className="text-muted text-xs">Includes carbon-ceramic brakes, adaptive track damping, and increased top speed limiter.</span>
              </label>
            </div>

            <div className="form-check p-3 bg-graphite border border-secondary">
              <input 
                type="checkbox" 
                className="form-check-input" 
                id="carbPkg"
                checked={carbonPackage}
                onChange={(e) => setCarbonPackage(e.target.checked)}
              />
              <label className="form-check-label text-offwhite text-sm ms-2 cursor-pointer w-100" htmlFor="carbPkg">
                <span className="fw-bold d-block font-display">Exterior Carbon Fiber Pack (+$12,000)</span>
                <span className="text-muted text-xs">Exposed carbon splitter, diffuser, mirror caps, and roof panel.</span>
              </label>
            </div>
          </div>

          {/* Summary Breakdown */}
          <div className="mb-4 font-mono text-sm">
            <div className="d-flex justify-content-between py-2 text-muted">
              <span>Base Price</span>
              <span>${basePrice.toLocaleString()}</span>
            </div>
            {performancePackage && (
              <div className="d-flex justify-content-between py-2 text-muted">
                <span>Track Performance Package</span>
                <span>+$8,500</span>
              </div>
            )}
            {carbonPackage && (
              <div className="d-flex justify-content-between py-2 text-muted">
                <span>Carbon Fiber Exterior Pack</span>
                <span>+$12,000</span>
              </div>
            )}
            <div className="d-flex justify-content-between py-3 border-top border-secondary fw-bold text-offwhite fs-5">
              <span>Total Price</span>
              <span className="text-bronze">${totalPrice.toLocaleString()}</span>
            </div>
          </div>

          <button onClick={reserveBuild} className="btn btn-bronze w-100 py-3">
            Reserve Custom Build
          </button>
          {reserveMessage && <div className="text-bronze text-center mt-3 font-mono text-xs">{reserveMessage}</div>}
        </div>
      </div>
    </div>
  );
}


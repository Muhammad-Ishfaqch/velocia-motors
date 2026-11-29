import React, { useEffect, useState } from 'react';
import { vehiclesData } from './data/vehicles';
import api from './api/client';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VehicleGrid from './components/VehicleGrid';
import Inventory from './components/Inventory';
import VehicleDetail from './components/VehicleDetail';
import Comparison from './components/Comparison';
import VehicleMatcher from './components/VehicleMatcher';
import FinanceCalculator from './components/FinanceCalculator';
import TestDriveForm from './components/TestDriveForm';
import ShowroomSection from './components/ShowroomSection';
import WhyVelocia from './components/WhyVelocia';
import ExperienceTimeline from './components/ExperienceTimeline';
import FeaturedStory from './components/FeaturedStory';
import Testimonials from './components/Testimonials';
import ShowroomLocation from './components/ShowroomLocation';
import FAQSection from './components/FAQSection';
import FinalCTA from './components/FinalCTA';
import HeroSearchModal from './components/HeroSearchModal';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';

export default function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'inventory' | 'detail' | 'compare'
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [compareList, setCompareList] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [vehicles, setVehicles] = useState(vehiclesData);
  const [inventoryCategory, setInventoryCategory] = useState('ALL');
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    api.vehicles({ page_size: 50 }).then((res) => {
      const rows = res?.data?.results || res?.data || [];
      if (Array.isArray(rows) && rows.length) setVehicles(rows);
    }).catch(() => { /* static dataset remains as resilient fallback */ });
  }, []);

  // Compare handlers
  const handleToggleCompare = (vehicle) => {
    if (compareList.some(v => v.id === vehicle.id)) {
      setCompareList(compareList.filter(v => v.id !== vehicle.id));
    } else {
      if (compareList.length >= 3) {
        setToast('You can compare a maximum of 3 vehicles simultaneously.');
        return;
      }
      setCompareList([...compareList, vehicle]);
    }
  };

  const handleRemoveCompare = (id) => {
    setCompareList(compareList.filter(v => v.id !== id));
  };

  const handleClearCompare = () => {
    setCompareList([]);
  };

  const handleSelectVehicle = (vehicle) => {
    setSelectedVehicle(vehicle);
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view, category = 'ALL') => {
    setCurrentView(view);
    if (view === 'inventory') setInventoryCategory(category);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTestDrive = () => {
    const el = document.getElementById('test-drive-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setCurrentView('home');
      setTimeout(() => {
        const el2 = document.getElementById('test-drive-section');
        if (el2) el2.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const scrollToFinance = () => {
    const el = document.getElementById('finance-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setCurrentView('home');
      setTimeout(() => {
        const el2 = document.getElementById('finance-section');
        if (el2) el2.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const scrollToShowroom = () => {
    const el = document.getElementById('showroom-location-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setCurrentView('home');
      setTimeout(() => {
        const el2 = document.getElementById('showroom-location-section');
        if (el2) el2.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <div className="bg-graphite text-offwhite min-vh-100">
      {/* Sticky Navigation */}
      <Navbar 
        onNavigate={handleNavigate} 
        activeView={currentView}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCompare={() => setCurrentView('compare')}
        compareList={compareList}
        onOpenTestDrive={scrollToTestDrive}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          className="position-fixed start-50 translate-middle-x bg-dark border border-bronze text-offwhite px-4 py-3 font-mono text-xs text-center animate-fade-in"
          style={{ top: 'calc(var(--navbar-height) + 16px)', zIndex: 1070, maxWidth: '90vw' }}
          role="alert"
        >
          {toast}
        </div>
      )}

      {/* Auth Modal (login / signup) — controlled globally via AuthContext */}
      <AuthModal />

      {/* Search Modal */}
      {searchOpen && (
        <HeroSearchModal 
          vehicles={vehicles} 
          onClose={() => setSearchOpen(false)} 
          onSelectVehicle={handleSelectVehicle}
        />
      )}

      {/* Main View Router */}
      {currentView === 'home' && (
        <>
          <Hero 
            onExplore={() => handleSelectVehicle(vehicles[0])} 
            onBookTestDrive={scrollToTestDrive} 
          />
          <div id="models-section">
            <VehicleGrid 
              vehicles={vehicles} 
              onSelectVehicle={handleSelectVehicle}
              onToggleCompare={handleToggleCompare}
              compareList={compareList}
              onViewAllInventory={() => handleNavigate('inventory')}
            />
          </div>
          <ShowroomSection />
          <WhyVelocia />
          <VehicleMatcher 
            vehicles={vehicles} 
            onSelectVehicle={handleSelectVehicle}
          />
          <div id="finance-section">
            <FinanceCalculator />
          </div>
          <ExperienceTimeline />
          <FeaturedStory onReadStory={() => handleSelectVehicle(vehicles.find(v => v.name?.includes('Aurelis')) || vehicles[0])} />
          <Testimonials />
          <div id="showroom-location-section">
            <ShowroomLocation />
          </div>
          <div id="test-drive-section">
            <TestDriveForm vehicles={vehicles} />
          </div>
          <FAQSection />
          <FinalCTA 
            onViewInventory={() => handleNavigate('inventory')}
            onBookTestDrive={scrollToTestDrive}
          />
        </>
      )}

      {currentView === 'inventory' && (
        <Inventory 
          vehicles={vehicles} 
          initialCategory={inventoryCategory}
          onSelectVehicle={handleSelectVehicle}
          onToggleCompare={handleToggleCompare}
          compareList={compareList}
        />
      )}

      {currentView === 'detail' && selectedVehicle && (
        <VehicleDetail 
          vehicle={selectedVehicle} 
          onBack={() => handleNavigate('inventory')}
          onToggleCompare={handleToggleCompare}
          isCompared={compareList.some(v => v.id === selectedVehicle.id)}
          onBookTestDrive={scrollToTestDrive}
        />
      )}

      {currentView === 'compare' && (
        <Comparison 
          compareList={compareList}
          onRemoveCompare={handleRemoveCompare}
          onClearCompare={handleClearCompare}
          onSelectVehicle={handleSelectVehicle}
        />
      )}

      {/* Footer */}
      <Footer 
        onNavigate={handleNavigate} 
        vehicles={vehicles}
        onSelectVehicle={handleSelectVehicle}
        onScrollToFinance={scrollToFinance}
        onScrollToTestDrive={scrollToTestDrive}
        onScrollToShowroom={scrollToShowroom}
      />
    </div>
  );
}


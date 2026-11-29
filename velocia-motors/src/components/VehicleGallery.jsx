import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function VehicleGallery({ images, vehicleName }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
  }, [images]);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="mb-5">
      {/* Main Image View */}
      <div className="position-relative bg-dark border border-secondary mb-3 img-zoom-container" style={{ height: '480px' }}>
        <img 
          src={images[currentIndex]} 
          alt={`${vehicleName} view ${currentIndex + 1}`} 
          className="w-100 h-100 object-fit-cover"
        />
        
        {images.length > 1 && (
          <>
            <button 
              onClick={prevImage} 
              className="position-absolute top-50 start-0 translate-middle-y btn btn-dark bg-graphite/80 text-offwhite border border-secondary m-3 p-2"
              title="Previous Image"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextImage} 
              className="position-absolute top-50 end-0 translate-middle-y btn btn-dark bg-graphite/80 text-offwhite border border-secondary m-3 p-2"
              title="Next Image"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}

        <div className="position-absolute bottom-0 end-0 m-3">
          <button 
            onClick={() => setFullscreen(true)}
            className="btn btn-sm btn-dark bg-graphite/85 text-offwhite border border-secondary d-flex align-items-center gap-1"
          >
            <Maximize2 size={16} /> Fullscreen
          </button>
        </div>
      </div>

      {/* Thumbnail Bar */}
      <div className="row g-2">
        {images.map((img, idx) => (
          <div key={idx} className="col-3">
            <div 
              onClick={() => setCurrentIndex(idx)}
              className={`border cursor-pointer transition-all ${currentIndex === idx ? 'border-bronze' : 'border-secondary opacity-60'}`}
              style={{ height: '90px', cursor: 'pointer' }}
            >
              <img src={img} alt="" className="w-100 h-100 object-fit-cover" />
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {fullscreen && (
        <div className="position-fixed inset-0 z-50 bg-graphite/95 d-flex flex-column align-items-center justify-content-center p-4" style={{ top: 0, left: 0, right: 0, bottom: 0, zIndex: 1050 }}>
          <button 
            onClick={() => setFullscreen(false)} 
            className="position-absolute top-0 end-0 m-4 btn btn-outline-custom text-xs"
          >
            Close [X]
          </button>
          <img src={images[currentIndex]} alt="" className="img-fluid max-vh-80 object-fit-contain mb-4 border border-secondary" style={{ maxHeight: '75vh' }} />
          <div className="d-flex gap-3 align-items-center">
            <button onClick={prevImage} className="btn btn-outline-custom"><ChevronLeft size={20} /></button>
            <span className="font-mono text-muted text-xs">{currentIndex + 1} / {images.length}</span>
            <button onClick={nextImage} className="btn btn-outline-custom"><ChevronRight size={20} /></button>
          </div>
        </div>
      )}
    </div>
  );
}


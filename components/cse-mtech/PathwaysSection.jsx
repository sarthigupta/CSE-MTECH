"use client";

import React, { useState } from 'react';
import { pathwaysData } from './pathwaysData';
import PathwaysModal from './PathwaysModal';

export default function PathwaysSection() {
  const [selectedPathway, setSelectedPathway] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hoveredPathwayId, setHoveredPathwayId] = useState(null);
  const [hoveredPathwayBtnId, setHoveredPathwayBtnId] = useState(null);

  const handlePathwayClick = (pathway) => {
    setSelectedPathway(pathway);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedPathway(null), 300);
  };

  return (
    <div id="pathways-section" className="mt-5 pt-5">
      <div className="text-center mb-3">
        <h3 className="display-6 fw-bold mb-3 kiet-text-tertiary">Three Distinct Pathways. One Unified Excellence.</h3>
        <p className="text-muted fs-5">Choose the pathway that aligns with your career aspirations and professional goals</p>
        <div className="d-flex justify-content-center mt-3">
          <div className="kiet-bg-secondary rounded-pill" style={{ width: '80px', height: '4px' }}></div>
        </div>
      </div>

      <div className="row g-4">
        {pathwaysData?.map((pathway) => {
          const isHovered = hoveredPathwayId === pathway.id;
          const isBtnHovered = hoveredPathwayBtnId === pathway.id;
          
          return (
            <div className="col-md-4" key={pathway.id}>
              <div
                onClick={() => handlePathwayClick(pathway)}
                className="card hover-zoom-card h-100 border border-light p-4 text-center cursor-pointer shadow-sm transition-all"
                style={{ 
                  cursor: 'pointer',
                  transform: isHovered ? 'translateY(-5px)' : 'none',
                }}
                onMouseEnter={() => setHoveredPathwayId(pathway.id)}
                onMouseLeave={() => setHoveredPathwayId(null)}
              >
                <h4 className="fs-5 fw-bold mb-3 text-dark">{pathway.title}</h4>
                <p className="small fw-bold text-secondary mb-3" style={{ minHeight: '40px' }}>{pathway.subtitle}</p>
                <p className="small text-muted mb-4" style={{ minHeight: '80px' }}>{pathway.shortDesc}</p>
                
                <button 
                  className="btn text-white w-100 fw-bold transition-all mt-auto"
                  style={{
                    backgroundColor: isBtnHovered ? '#085290' : '#164265',
                    borderColor: isBtnHovered ? '#085290' : '#164265'
                  }}
                  onMouseEnter={(e) => {
                    e.stopPropagation();
                    setHoveredPathwayBtnId(pathway.id);
                  }}
                  onMouseLeave={(e) => {
                    e.stopPropagation();
                    setHoveredPathwayBtnId(null);
                  }}
                >
                  View Complete Curriculum &rarr;
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <PathwaysModal open={isModalOpen} onClose={closeModal} pathway={selectedPathway} />
      )}
    </div>
  );
}

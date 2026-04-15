"use client";

import React from 'react';

export default function Infrastructure() {
  return (
    <section id="infrastructure" className="py-4" style={{ backgroundColor: '#fdfdfd' }}>
      <div className="container py-3">
        {/* Header */}
        <div className="text-center mb-3 pb-3">
          <h2 className="display-6 fw-bold kiet-text-tertiary mb-3">Infrastructure & Facilities</h2>
          <div className="d-flex justify-content-center">
            <div className="kiet-bg-secondary rounded-pill" style={{ width: '80px', height: '4px' }}></div>
          </div>
        </div>

        {/* Block 1: Learning Spaces */}
        <div className="row g-5 align-items-center mb-3 pb-3">
          <div className="col-lg-6">
            <img 
              src="https://images.unsplash.com/photo-1577896851206-a0799738f619?w=800&q=80" 
              alt="State-of-the-Art Learning Spaces" 
              className="img-fluid rounded-4 shadow"
            />
          </div>
          <div className="col-lg-6">
            <h3 className="display-6 fw-bold kiet-text-tertiary mb-0">State-of-the-Art</h3>
            <h3 className="display-6 fw-bold kiet-text-secondary mb-4">Learning Spaces</h3>
            
            <p className="text-muted mb-4" style={{ lineHeight: '1.8' }}>
              Experience learning in highly advanced, air-conditioned smart classrooms designed to foster a deeply collaborative and interactive learning environment. They feature premium audio-visual systems, high-speed connectivity, and ergonomic layouts carefully tailored for group discussions and modern teaching methodologies.
            </p>

            <div className="row g-3">
              <div className="col-sm-6 d-flex align-items-center gap-2">
                <div className="rounded-circle kiet-bg-secondary" style={{ width: '6px', height: '6px' }}></div>
                <span className="fw-bold kiet-text-tertiary" style={{ fontSize: '0.9rem' }}>Smart interactive boards</span>
              </div>
              <div className="col-sm-6 d-flex align-items-center gap-2">
                <div className="rounded-circle kiet-bg-secondary" style={{ width: '6px', height: '6px' }}></div>
                <span className="fw-bold kiet-text-tertiary" style={{ fontSize: '0.9rem' }}>Acoustically designed spaces</span>
              </div>
              <div className="col-sm-6 d-flex align-items-center gap-2">
                <div className="rounded-circle kiet-bg-secondary" style={{ width: '6px', height: '6px' }}></div>
                <span className="fw-bold kiet-text-tertiary" style={{ fontSize: '0.9rem' }}>High-end projection systems</span>
              </div>
              <div className="col-sm-6 d-flex align-items-center gap-2">
                <div className="rounded-circle kiet-bg-secondary" style={{ width: '6px', height: '6px' }}></div>
                <span className="fw-bold kiet-text-tertiary" style={{ fontSize: '0.9rem' }}>Flexible collaborative seating</span>
              </div>
            </div>
          </div>
        </div>

        {/* Block 2: Laboratories & HPC */}
        <div className="row g-5 align-items-center pt-2">
          <div className="col-lg-6 order-lg-2">
            <img 
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80" 
              alt="Advanced Laboratories & HPC" 
              className="img-fluid rounded-4 shadow"
            />
          </div>
          <div className="col-lg-6 order-lg-1">
            <h3 className="display-6 fw-bold kiet-text-tertiary mb-0">Advanced</h3>
            <h3 className="display-6 fw-bold kiet-text-secondary mb-4">Laboratories & HPC</h3>
            
            <p className="text-muted mb-4" style={{ lineHeight: '1.8' }}>
              Immerse yourself in world-class research facilities powered by enterprise-grade hardware. Our computing laboratories contain extensive toolsets for AI, data science, and deep learning, fully supported by robust networking architecture to seamlessly handle data-intensive computational challenges.
            </p>

            <div className="row g-3">
              <div className="col-sm-6 d-flex align-items-center gap-2">
                <div className="rounded-circle kiet-bg-secondary" style={{ width: '6px', height: '6px' }}></div>
                <span className="fw-bold kiet-text-tertiary" style={{ fontSize: '0.9rem' }}>NVIDIA DGX Supercomputing</span>
              </div>
              <div className="col-sm-6 d-flex align-items-center gap-2">
                <div className="rounded-circle kiet-bg-secondary" style={{ width: '6px', height: '6px' }}></div>
                <span className="fw-bold kiet-text-tertiary" style={{ fontSize: '0.9rem' }}>Gigabit campus ethernet</span>
              </div>
              <div className="col-sm-6 d-flex align-items-center gap-2">
                <div className="rounded-circle kiet-bg-secondary" style={{ width: '6px', height: '6px' }}></div>
                <span className="fw-bold kiet-text-tertiary" style={{ fontSize: '0.9rem' }}>24/7 cloud resource access</span>
              </div>
              <div className="col-sm-6 d-flex align-items-center gap-2">
                <div className="rounded-circle kiet-bg-secondary" style={{ width: '6px', height: '6px' }}></div>
                <span className="fw-bold kiet-text-tertiary" style={{ fontSize: '0.9rem' }}>Dedicated AI & ML hardware</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

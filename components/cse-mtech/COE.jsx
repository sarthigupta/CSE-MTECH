"use client";

import React from 'react';

const coeData = [
  {
    id: 1,
    title: "Apple certified ios development Lab",
    description: "The Apple certified ios development Lab is a state-of-the-art innovation space dedicated to building world-class applications for the Apple ecosystem. Equipped with modern Mac systems, the lab enables students to master Swift, UIKit/SwiftUI, and end-to-end app development.\n\nStudents work on real-world app projects, gaining hands-on experience in performance optimization, API integration, and App Store readiness.",
    image: "https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?w=800&q=80",
    stats: [
      { value: "30+", label: "MAC SYSTEMS" },
      { value: "50+", label: "APPS BUILT" },
      { value: "100%", label: "HANDS-ON" }
    ]
  },
  {
    id: 2,
    title: "Supercomputing with DGX",
    description: "Powered by the NVIDIA DGX A100, this Centre of Excellence brings enterprise-level AI infrastructure directly to students. It enables training of large-scale deep learning models and real-time AI deployment.\n\nThe facility acts as a launchpad for cutting-edge research, innovation, and industry-driven AI solutions.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    stats: [
      { value: "5 PF", label: "COMPUTING" },
      { value: "320GB", label: "GPU MEMORY" },
      { value: "8x", label: "A100 GPUS" }
    ]
  },
  {
    id: 3,
    title: "PARAM Shavak HPC Lab",
    description: "The PARAM Shavak supercomputer, developed by C-DAC, empowers students with hands-on experience in high-performance computing and parallel processing.\n\nIt supports complex simulations, big data analysis, and scientific computing—bridging the gap between academic learning and real-world computational challenges.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80", // Better placeholder
    stats: [
      { value: "C-DAC", label: "DEVELOPED BY" },
      { value: "Scientific", label: "COMPUTING" },
      { value: "Complex", label: "SIMULATIONS" }
    ]
  }
];

export default function COE() {
  return (
    <section id="coe" className="py-4 bg-light">
      <div className="container py-3">
        {/* Header */}
        <div className="text-center mb-3">
          <h2 className="display-6 fw-bold kiet-text-tertiary mb-3">Centres of Excellence</h2>
          <div className="d-flex justify-content-center mb-4">
            <div className="kiet-bg-secondary rounded-pill" style={{ width: '80px', height: '4px' }}></div>
          </div>
          <p className="text-muted fs-5 mx-auto" style={{ maxWidth: '800px' }}>
            World-class facilities empowering students with cutting-edge technology and industry-grade infrastructure.
          </p>
        </div>

        {/* COE Cards Grid */}
        <div className="row g-4 justify-content-center">
          {coeData.map((coe) => (
            <div className="col-lg-4 col-md-6" key={coe.id}>
              <div className="card hover-zoom-card h-100 border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                <img
                  src={coe.image}
                  alt={coe.title}
                  className="w-100 object-fit-cover"
                  style={{ height: '220px' }}
                />
                <div className="card-body p-4 d-flex flex-column">
                  <h4 className="fs-5 fw-bold kiet-text-tertiary mb-3">{coe.title}</h4>
                  <div className="text-muted small mb-4 flex-grow-1" style={{ whiteSpace: 'pre-wrap' }}>
                    {coe.description}
                  </div>
                  
                  {/* Stats border top */}
                  <div className="border-top pt-3 mt-auto">
                    <div className="row text-center">
                      {coe.stats.map((stat, idx) => (
                        <div className="col" key={idx}>
                          <div className="fw-bold fs-5 kiet-text-tertiary">{stat.value}</div>
                          <div className="text-uppercase text-muted" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

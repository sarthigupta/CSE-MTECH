"use client";

import React, { useState } from 'react';

const clubsData = [
  {
    id: 1,
    name: "Google Developer Groups (GDG)",
    logo: "https://placehold.co/200x100/ffffff/333333?text=GDG",
    badges: ["WEB", "ANDROID", "CLOUD"],
    description: "The Google Developer Groups (GDG) at KIET, Ghaziabad is a dynamic, student-driven technical community dedicated to empowering learners through hands-on skills, innovation, and real-world problem-solving.\n\nSupported by Google Developers, the club provides a platform for students to explore emerging technologies such as web development, Android, cloud computing, machine learning, and AI. It conducts workshops, hackathons, coding sessions, and project-based learning activities to bridge the gap between academic knowledge and industry requirements. GDG KIET encourages collaboration, creativity, and leadership, helping students build strong technical portfolios while contributing to impactful community solutions and preparing them for future technological careers."
  },
  {
    id: 2,
    name: "Data Science and Deep Learning (DSDL)",
    logo: "https://placehold.co/200x100/ffffff/333333?text=DSDL",
    badges: ["AI", "MACHINE LEARNING", "DATA"],
    description: "Data Science and Deep Learning (DSDL) club focuses on advancing students' knowledge in the realm of artificial intelligence, predictive modeling, and data analytics. Students get hands-on experience working with massive datasets and complex neural networks."
  },
  {
    id: 3,
    name: "Microsoft Student Ambassadors",
    logo: "https://placehold.co/200x100/ffffff/333333?text=MLSA",
    badges: ["AZURE", "DEVELOPMENT", "M365"],
    description: "The Microsoft Learn Student Ambassadors (MLSA) chapter aims to build a strong developer community that learns and grows together, utilizing Microsoft technologies and tools to solve real-world problems."
  },
  {
    id: 4,
    name: "FOSSCU (Open Source)",
    logo: "https://placehold.co/200x100/ffffff/333333?text=FOSSCU",
    badges: ["OPEN SOURCE", "LINUX", "COMMUNITY"],
    description: "Free and Open Source Software Community United (FOSSCU) is dedicated to promoting the open-source culture. We encourage students to contribute to open-source projects, understand licensing, and build a collaborative mindset."
  }
];

export default function Clubs() {
  const [selectedClub, setSelectedClub] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (club) => {
    setSelectedClub(club);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedClub(null), 300);
  };

  return (
    <section id="clubs" className="py-4 bg-white">
      <div className="container py-3">
        {/* Header */}
        <div className="text-center mb-3">
          <h2 className="display-6 fw-bold kiet-text-tertiary mb-3">Clubs</h2>
          <div className="d-flex justify-content-center">
            <div className="kiet-bg-secondary rounded-pill" style={{ width: '80px', height: '4px' }}></div>
          </div>
        </div>

        {/* Clubs Grid with Connecting Line */}
        <div className="position-relative mt-5 pt-3">
          {/* Background horizontal line */}
          <div 
            className="position-absolute top-50 start-0 w-100 border-top border-2" 
            style={{ zIndex: 0, marginTop: '-20px', borderColor: '#e9ecef' }}
          ></div>

          <div className="row g-4 position-relative align-items-start" style={{ zIndex: 1, paddingBottom: '3rem' }}>
            {clubsData.map((club, index) => {
              // Creating the staggered zigzag effect (Card 1 high, Card 2 low, etc.)
              const isLower = index % 2 !== 0;
              
              return (
                <div className="col-lg-3 col-md-6" key={club.id} style={{ marginTop: isLower ? '4rem' : '0' }}>
                  <div className="card hover-zoom-card h-100 border-0 shadow-sm rounded-4 text-center bg-white" style={{ border: '1px solid #f8f9fa', minHeight: '260px' }}>
                    <div className="card-body p-4 d-flex flex-column align-items-center">
                      
                      {/* Fake Image Logo Container */}
                      <div className="bg-light rounded-3 d-flex align-items-center justify-content-center mb-4 w-100" style={{ height: '120px' }}>
                        <img src={club.logo} alt={club.name} className="img-fluid object-fit-contain p-3" style={{ maxHeight: '100%' }} />
                      </div>
                      
                      <h5 className="fw-bold mb-4 fs-6">{club.name}</h5>
                      
                      <button 
                        onClick={() => openModal(club)}
                        className="btn btn-outline-secondary rounded-pill mt-auto px-4 py-1 text-muted bg-white"
                        style={{ fontSize: '0.85rem', borderColor: '#dee2e6' }}
                      >
                        Explore &gt;
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Club Modal Overlay */}
      {isModalOpen && selectedClub && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center animate-fade-in" style={{ zIndex: 1050 }}>
          {/* Backdrop */}
          <div 
            className="position-absolute top-0 start-0 w-100 h-100 bg-dark" 
            style={{ opacity: 0.75 }}
            onClick={closeModal}
          ></div>
          
          {/* Modal Content */}
          <div className="bg-white rounded-4 shadow-lg position-relative animate-slide-up mx-3" style={{ maxWidth: '700px', width: '100%', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>
            
            {/* Top Close Button */}
            <button 
              onClick={closeModal}
              className="btn btn-light rounded-circle position-absolute d-flex align-items-center justify-content-center shadow-sm"
              style={{ top: '20px', right: '20px', width: '36px', height: '36px', zIndex: 10 }}
            >
              <span aria-hidden="true" className="fs-5">&times;</span>
            </button>

            {/* Modal Body */}
            <div className="p-5 text-center overflow-auto custom-scrollbar">
              <h3 className="fw-bold kiet-text-tertiary mb-3">{selectedClub.name}</h3>
              
              <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
                {selectedClub.badges.map((badge, idx) => (
                  <span key={idx} className="badge bg-white text-muted border border-secondary border-opacity-25 rounded-1 py-1 px-2" style={{ letterSpacing: '0.5px', fontWeight: '500' }}>
                    {badge}
                  </span>
                ))}
              </div>

              <div className="text-muted text-center mx-auto" style={{ lineHeight: '1.8', fontSize: '1rem', whiteSpace: 'pre-line' }}>
                {selectedClub.description}
              </div>

              {/* Bottom Close Button */}
              <div className="mt-5">
                <button 
                  className="btn kiet-bg-tertiary text-white rounded-3 px-4 py-2 fw-medium"
                  onClick={closeModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

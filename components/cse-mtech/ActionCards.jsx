"use client";

import React, { useState } from 'react';
import { BookOpen, Users, Award, TrendingUp } from 'lucide-react';

export default function ActionCards() {
  const [selectedActionCard, setSelectedActionCard] = useState(null);

  const buttons = [
    { id: 'curriculum', label: 'View Curriculum', icon: BookOpen, description: 'Semester-wise subjects, labs & electives' },
    { id: 'eligibility', label: 'Eligibility', icon: Users, description: 'Qualification criteria & age limit' },
    { id: 'scholarship', label: 'Fee & Scholarship', icon: Award, description: 'Tuition, hostel & merit scholarships' },
    { id: 'apply', label: 'Apply Now', icon: TrendingUp, description: 'Applications open for 2026-27' },
  ];

  const handleActionCardClick = (id) => {
    if (id === 'apply') return;
    if (id === 'curriculum') {
      if (typeof document !== 'undefined') {
        const pathwaysSection = document.getElementById('pathways-section');
        if (pathwaysSection) pathwaysSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      setSelectedActionCard(id);
    }
  };

  const closeModal = () => setSelectedActionCard(null);

  return (
    <>
      <div className="row g-4 mt-5 pt-4">
        {buttons.map((button) => {
          const Icon = button.icon;
          const isApplyButton = button.id === 'apply';
          
          const Wrapper = isApplyButton ? 'a' : 'div';
          const wrapperProps = isApplyButton 
            ? { href: 'https://admission.kiet.edu/', target: '_blank', rel: 'noopener noreferrer' } 
            : { onClick: () => handleActionCardClick(button.id), role: 'button', tabIndex: 0 };

          return (
            <div className="col-md-6 col-lg-3" key={button.id}>
              <Wrapper
                {...wrapperProps}
                className={`card h-100 p-4 text-decoration-none shadow-sm hover-zoom-card ${isApplyButton ? 'kiet-bg-tertiary text-white border-0' : 'bg-white border border-light'}`}
                style={{ cursor: 'pointer' }}
              >
                <div className="mb-3">
                  <div className={`p-2 rounded-3 d-inline-block ${isApplyButton ? 'kiet-text-secondary bg-white bg-opacity-10' : 'kiet-text-tertiary bg-light'}`}>
                    <Icon size={24} strokeWidth={2.5} />
                  </div>
                </div>
                <h4 className={`fs-5 fw-bold mb-2 ${isApplyButton ? 'text-white' : 'kiet-text-tertiary'}`}>
                  {button.label}
                </h4>
                <p className={`small mb-4 ${isApplyButton ? 'text-white-50' : 'text-muted'}`}>
                  {button.description}
                </p>
                <div className={`mt-auto small fw-bold text-uppercase ${isApplyButton ? 'kiet-text-secondary' : 'kiet-text-tertiary'}`}>
                  {isApplyButton ? 'Apply Now' : 'Learn more'} &rarr;
                </div>
              </Wrapper>
            </div>
          );
        })}
      </div>

      {/* Modal Render Logic */}
      {selectedActionCard && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center animate-fade-in" style={{ zIndex: 1050 }}>
          {/* Backdrop Overlay */}
          <div 
            className="position-absolute top-0 start-0 w-100 h-100 bg-dark" 
            style={{ opacity: 0.6 }}
            onClick={closeModal}
          ></div>
          
          {/* Main Modal Shell - Width increased to 950px */}
          <div className="bg-white rounded-4 shadow-lg position-relative animate-slide-up mx-3 overflow-hidden d-flex flex-column" style={{ width: '100%', maxWidth: '950px', maxHeight: '95vh' }}>
            
            {/* Modal Header - Reduced padding */}
            <div className="px-4 pt-4 pb-0 position-relative">
              <button 
                onClick={closeModal}
                className="btn btn-sm btn-light border-0 rounded-circle position-absolute text-muted fs-5 d-flex align-items-center justify-content-center"
                style={{ top: '20px', right: '20px', width: '32px', height: '32px' }}
              >
                &times;
              </button>
              <h3 className="fw-bold kiet-text-tertiary mb-2">
                {selectedActionCard === 'eligibility' ? 'Eligibility' : 'Fee & Scholarship'}
              </h3>
              <div className="kiet-bg-secondary" style={{ width: '45px', height: '3px' }}></div>
            </div>

            {/* Modal Body - Reduced padding to fit without scroll */}
            <div className="p-4 overflow-auto custom-scrollbar">
              
              {/* === Eligibility Content === */}
              {selectedActionCard === 'eligibility' && (
                <div className="card rounded-3 border border-light overflow-hidden shadow-sm">
                  <table className="table table-borderless mb-0">
                    <thead className="border-bottom text-start">
                      <tr>
                        <th className="py-2 px-4 fw-bold kiet-text-tertiary" style={{ width: '35%', backgroundColor: '#fcfcfc' }}>Criteria</th>
                        <th className="py-2 px-4 fw-bold kiet-text-tertiary" style={{ backgroundColor: '#fcfcfc' }}>Requirement</th>
                      </tr>
                    </thead>
                    <tbody className="text-start">
                      <tr className="border-bottom border-light">
                        <td className="py-3 px-4 text-muted align-middle">Qualification</td>
                        <td className="py-3 px-4 text-muted align-middle">B.E./B.Tech (CSE / IT / Allied) or MCA</td>
                      </tr>
                      <tr className="border-bottom border-light">
                        <td className="py-3 px-4 text-muted align-middle">Minimum Academic Requirement</td>
                        <td className="py-3 px-4 text-muted align-middle">6.5 CGPA</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 text-muted align-middle">Preference</td>
                        <td className="py-3 px-4 text-muted align-middle">GATE qualified candidates preferred</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {/* === Fee & Scholarship Content === */}
              {selectedActionCard === 'scholarship' && (
                <>
                  <div className="rounded-3 p-3 mb-3" style={{ backgroundColor: '#fff8f5', border: '1px solid #fbe6de' }}>
                    <h5 className="fw-bold kiet-text-tertiary mb-2 fs-6">
                      Total Annual Tuition Fee: <span className="kiet-text-secondary">₹1,70,000 / Year</span>
                    </h5>
                    <ul className="text-muted small mb-0 ps-3" style={{ lineHeight: '1.6' }}>
                      <li>Exam Fee: ₹10,000 / Year</li>
                      <li>Caution Money: ₹5,000 <span className="fst-italic">(Refundable)</span></li>
                    </ul>
                  </div>

                  <div className="card rounded-3 border border-light overflow-hidden shadow-sm">
                    <div className="table-responsive">
                      <table className="table table-borderless mb-0">
                        <thead className="border-bottom text-start text-nowrap">
                          <tr>
                            <th className="py-2 px-4 fw-bold kiet-text-tertiary" style={{ backgroundColor: '#fcfcfc' }}>Scholarship %</th>
                            <th className="py-2 px-4 fw-bold kiet-text-tertiary" style={{ backgroundColor: '#fcfcfc' }}>Eligibility (CGPA)</th>
                            <th className="py-2 px-4 fw-bold kiet-text-tertiary" style={{ backgroundColor: '#fcfcfc' }}>Tuition Fee Relaxation</th>
                            <th className="py-2 px-4 fw-bold kiet-text-tertiary" style={{ backgroundColor: '#fcfcfc' }}>Remarks</th>
                          </tr>
                        </thead>
                        <tbody className="text-start">
                          <tr className="border-bottom border-light">
                            <td className="py-3 px-4 fw-bold kiet-text-tertiary align-middle">40%</td>
                            <td className="py-3 px-4 text-muted align-middle">8.0 & above</td>
                            <td className="py-3 px-4 text-muted align-middle">₹68,000</td>
                            <td className="py-3 px-4 text-muted align-middle">Highest merit scholarship</td>
                          </tr>
                          <tr className="border-bottom border-light">
                            <td className="py-3 px-4 fw-bold kiet-text-tertiary align-middle">30%</td>
                            <td className="py-3 px-4 text-muted align-middle">7.5 - &lt; 8.0</td>
                            <td className="py-3 px-4 text-muted align-middle">₹51,000</td>
                            <td className="py-3 px-4 text-muted align-middle">Merit-based</td>
                          </tr>
                          <tr className="border-bottom border-light">
                            <td className="py-3 px-4 fw-bold kiet-text-tertiary align-middle">20%</td>
                            <td className="py-3 px-4 text-muted align-middle">7.0 - &lt; 7.5</td>
                            <td className="py-3 px-4 text-muted align-middle">₹34,000</td>
                            <td className="py-3 px-4 text-muted align-middle">Merit-based</td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 fw-bold kiet-text-secondary align-middle">+5%</td>
                            <td className="py-3 px-4 text-muted align-middle fw-medium">KIET Alumni</td>
                            <td className="py-3 px-4 text-muted align-middle">Additional Relaxation</td>
                            <td className="py-3 px-4 text-muted align-middle">Extra benefit for alumni</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

            </div>
          </div>
        </div>
      )}
    </>
  );
}

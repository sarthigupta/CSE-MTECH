// File path: /components/Overview.jsx
"use client";

import React, { useState } from 'react';
import ActionCards from './ActionCards';
import PathwaysSection from './PathwaysSection';

export default function Overview() {
  const [imageHovered, setImageHovered] = useState(false);

  return (
    <section id="overview" className="py-4 bg-white">
      <div className="container py-3">
        
        {/* Header */}
        <h2 className="display-6 fw-bold text-center kiet-text-tertiary mb-2">
          M.Tech (CSE) Overview
        </h2>
        <div className="d-flex justify-content-center mb-3">
          <div className="kiet-bg-secondary rounded-pill" style={{ width: '100px', height: '4px' }}></div>
        </div>

        {/* Content & Image Row */}
        <div className="row align-items-center gy-5">
          
          {/* Text Content */}
          <div className="col-lg">
            <div className="bg-white rounded-4 p-4 shadow-sm border border-light" style={{ borderLeft: '4px solid #f15b20' }}>
              <h3 className="h2 fw-bold mb-4 kiet-text-tertiary">Dear Aspirants,</h3>
              
              <div className="text-muted" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                <p className="fw-medium fst-italic mb-4 text-dark">
                  &quot;It is my privilege to welcome you to the Department of Computer Science &amp; 
                  Engineering, accredited by NBA until June 2027. The department offers 
                  well-structured 4-year B.Tech and 2-year M.Tech programmes designed to build 
                  strong computational foundations and prepare students for the evolving global 
                  technology landscape.&quot;
                </p>
                <p className="mb-3">
                  Our academic framework integrates core computer science with emerging domains 
                  such as Artificial Intelligence, Data Science, Cloud Computing, and Cyber Security, 
                  enabling students to develop strong technical depth and advanced problem-solving 
                  abilities required in modern industries.
                </p>
                <p className="mb-3">
                  Students benefit from a premium learning ecosystem supported by modern laboratories, 
                  research-driven initiatives, and continuous industry exposure. Opportunities such as 
                  internships, live projects, technical competitions, and collaborative activities help 
                  transform academic learning into real-world competence.
                </p>
                <p className="mb-0">
                  With focused placement orientation, dedicated faculty mentorship, and structured skill 
                  development support, we aim to nurture confident engineers, innovative thinkers, and 
                  responsible technology professionals ready to build impactful and successful careers.
                </p>
              </div>
            </div>
          </div>

          {/* Dean's Image */}
          <div className="col-lg-5 text-center position-relative">
            <div 
              className="position-relative mx-auto rounded-4 shadow" 
              style={{ maxWidth: '450px', backgroundColor: '#F8FAFC', transition: 'all 0.3s ease', transform: imageHovered ? 'translateY(-5px)' : 'none' }}
              onMouseEnter={() => setImageHovered(true)}
              onMouseLeave={() => setImageHovered(false)}
            >
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=450&h=537&fit=crop"
                alt="Dr. Vineet Kumar Sharma - Dean, CSE"
                width={450}
                height={537}
                className="img-fluid rounded-4 object-fit-cover align-bottom"
                style={{ filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.08))' }}
              />
              
              <div 
                className="position-absolute start-50 translate-middle-x kiet-bg-tertiary rounded-3 p-3 shadow-lg w-75"
                style={{ bottom: '-30px', borderBottom: '4px solid #f15b20' }}
              >
                <h4 className="fw-bold fs-5 mb-1 text-white">Dr. Vineet Kumar Sharma</h4>
                <p className="small text-white-50 text-uppercase tracking-wide mb-0">Senior Professor & Dean, CSE</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Cards Grid Component */}
        <ActionCards />

        {/* Pathways Section Component */}
        <PathwaysSection />

      </div>
    </section>
  );
}

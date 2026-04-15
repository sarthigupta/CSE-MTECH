"use client";

import React from 'react';

const logos = [
  { name: "Unthinkable", domain: "unthinkable.co" },
  { name: "Wipro", domain: "wipro.com" },
  { name: "Accenture", domain: "accenture.com" },
  { name: "Adani", domain: "adani.com" },
  { name: "Adobe", domain: "adobe.com" },
  { name: "Airtel", domain: "airtel.in" },
  { name: "Amazon", domain: "amazon.com" },
  { name: "TCS", domain: "tcs.com" },
  { name: "Infosys", domain: "infosys.com" }
];

export default function Recruiters() {
  return (
    <section id="recruiters" className="py-4 bg-white overflow-hidden">
      <div className="container py-3">
        {/* Header */}
        <div className="text-center mb-3 pb-2">
          <h2 className="display-6 fw-bold kiet-text-tertiary mb-3">Our Top Recruiters</h2>
          <div className="d-flex justify-content-center">
            <div className="kiet-bg-secondary rounded-pill" style={{ width: '80px', height: '4px' }}></div>
          </div>
        </div>

        {/* Infinite CSS Ticker / Carousel */}
        <div className="position-relative w-100" style={{ padding: '20px 0' }}>
          
          {/* Custom style for the infinite scroll animation */}
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes slide {
              0% { transform: translateX(0); }
              100% { transform: translateX(calc(-200px * 9)); }
            }
            .ticker-track {
              display: flex;
              width: calc(200px * 18);
              animation: slide 30s linear infinite;
            }
            .ticker-track:hover {
              animation-play-state: paused;
            }
          `}} />

          {/* Wrapper to clip overflow */}
          <div className="overflow-hidden w-100">
            {/* The moving track containing two sets of logos for seamless looping */}
            <div className="ticker-track align-items-center">
              {[...logos, ...logos].map((logo, idx) => (
                <div 
                  key={idx} 
                  className="d-flex justify-content-center align-items-center" 
                  style={{ width: '200px', flexShrink: 0, padding: '0 20px' }}
                >
                  {/* Using Clearbit Logo API for realistic recognizable logos */}
                  <img 
                    src={`https://logo.clearbit.com/${logo.domain}`} 
                    alt={`${logo.name} logo`} 
                    style={{ 
                      maxWidth: '120px', 
                      maxHeight: '60px', 
                      objectFit: 'contain',
                      filter: 'grayscale(20%) opacity(0.8)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.filter = 'grayscale(0%) opacity(1)';
                      e.currentTarget.style.transform = 'scale(1.05)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.filter = 'grayscale(20%) opacity(0.8)';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                    // Fallback to text if API image fails
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextSibling.style.display = 'block';
                    }}
                  />
                  <span style={{ display: 'none', fontWeight: 'bold', color: '#555', fontSize: '1.2rem' }}>
                    {logo.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

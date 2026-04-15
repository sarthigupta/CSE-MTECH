"use client";

import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { facultyData } from './facultyData';

const categories = [
  { id: 'All', label: 'All Faculty', count: 42 },
  { id: 'Professors', label: 'Professors', count: 3 },
  { id: 'Associate Professors', label: 'Associate Professors', count: 8 },
  { id: 'Assistant Professors', label: 'Assistant Professors', count: 28 },
  { id: 'Adjunct Faculty', label: 'Adjunct Faculty', count: 1 },
  { id: 'Others', label: 'Others', count: 2 },
];

export default function Faculty() {
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter faculties (in reality, we would use real data for all 42, but we use the demo ones)
  const filteredFaculty = facultyData.filter(faculty => 
    activeCategory === 'All' || faculty.category === activeCategory
  );

  return (
    <section id="faculty" className="py-4 bg-white">
      <div className="container py-3">
        {/* Header */}
        <div className="text-center mb-3">
          <h2 className="display-6 fw-bold kiet-text-tertiary mb-3">Faculty</h2>
          <div className="d-flex justify-content-center mb-3">
            <div className="kiet-bg-secondary rounded-pill" style={{ width: '80px', height: '4px' }}></div>
          </div>
        </div>

        {/* Filter Badges */}
        <div className="d-flex flex-wrap gap-3 mb-3">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`btn rounded-pill d-flex align-items-center gap-2 px-3 py-2 transition-all ${
                  isActive 
                    ? 'kiet-bg-secondary text-white border-0' 
                    : 'bg-white text-dark border border-2 border-light'
                }`}
                style={{ fontWeight: '500', fontSize: '0.95rem' }}
              >
                {cat.label}
                <span 
                  className={`badge rounded-pill ${
                    isActive ? 'bg-white bg-opacity-25 text-white' : 'bg-light text-muted'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Faculty Carousel */}
        <div 
          className="d-flex gap-4 pb-4 overflow-x-auto" 
          style={{ 
            scrollSnapType: 'x mandatory', 
            scrollbarWidth: 'none', // For Firefox
            msOverflowStyle: 'none' // For IE
          }} 
        >
          {/* Hide scrollbar for Chrome/Safari */}
          <style dangerouslySetInnerHTML={{__html: `
            .overflow-x-auto::-webkit-scrollbar { display: none; }
          `}} />

          {filteredFaculty.map((faculty) => (
            <div 
              key={faculty.id} 
              className="card hover-zoom-card border border-light shadow-sm flex-shrink-0 rounded-4 overflow-hidden"
              style={{ width: '260px', scrollSnapAlign: 'start' }}
            >
              {/* Image Section */}
              <div className="bg-light d-flex justify-content-center align-items-end" style={{ height: '240px' }}>
                <img 
                  src={faculty.image} 
                  alt={faculty.name} 
                  className="img-fluid"
                  style={{ maxHeight: '100%', objectFit: 'contain' }} 
                />
              </div>

              {/* Info Section */}
              <div className="card-body text-center p-4 bg-white d-flex flex-column h-100">
                <h5 className="fw-bold mb-2 kiet-text-tertiary fs-6">{faculty.name}</h5>
                
                <div className="mb-4">
                  <p className="text-muted small mb-1">{faculty.role}</p>
                  {faculty.subrole && <p className="text-muted small mb-1">{faculty.subrole}</p>}
                  <p className="text-muted small mb-0" style={{ fontSize: '0.75rem' }}>{faculty.qualification}</p>
                </div>
                
                {/* Email Button */}
                <div className="mt-auto pt-3 border-top border-light">
                  <a 
                    href={`mailto:${faculty.email}`}
                    className="btn btn-light rounded-circle shadow-sm border-0 d-inline-flex align-items-center justify-content-center"
                    style={{ width: '38px', height: '38px' }}
                  >
                    <Mail size={16} className="text-muted" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

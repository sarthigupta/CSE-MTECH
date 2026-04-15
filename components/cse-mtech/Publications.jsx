"use client";

import React from 'react';
import { BookOpen, Users, Book, Bookmark, Lightbulb, GraduationCap, FileText } from 'lucide-react';

const statsData = [
  { id: 1, label: 'JOURNAL', value: '94+', icon: BookOpen },
  { id: 2, label: 'CONFERENCE', value: '144+', icon: Users },
  { id: 3, label: 'BOOK', value: '3+', icon: Book },
  { id: 4, label: 'BOOK CHAPTER', value: '26+', icon: Bookmark },
  { id: 5, label: 'PATENT PUBLISHED', value: '68+', icon: Lightbulb },
  { id: 6, label: 'PH.D GUIDANCE', value: '9+', icon: GraduationCap },
];

const highlightsData = [
  {
    id: 1,
    title: "Quantifying overall agreement between explanation methods to address the disagreement problem",
    publisher: "Published by Springer nature",
    hasOrangeBorder: true
  },
  {
    id: 2,
    title: "Hybrid CNN-transformer model with BM3D and YOLOv8 for early detection of lung cancer in low-dose CT scans",
    publisher: "Published by Nature",
    hasOrangeBorder: false
  },
  {
    id: 3,
    title: "SGELAN-T3: A Novel Lightweight Convolutional Block for Efficient Sugarcane Stem Health Detection",
    publisher: "Published by Sage Journals, IOS Press",
    hasOrangeBorder: false
  },
  {
    id: 4,
    title: "Real time sugarcane stem health detection with YOLOv8 tinier and RepNCSP ELAN",
    publisher: "Published by Nature",
    hasOrangeBorder: true
  }
];

const yearlyLinks = [
  "Research and Publications 2024-25",
  "Research and Publications 2023-24",
  "Research and Publications 2022-23"
];

export default function Publications() {
  return (
    <section id="publications" className="py-4" style={{ backgroundColor: '#f9f9f9' }}>
      <div className="container py-3 px-4 px-lg-5">

        {/* Header */}
        <div className="text-center mb-3">
          <h2 className="display-6 fw-bold kiet-text-tertiary mb-3">Publications & Research</h2>
          <div className="d-flex justify-content-center">
            <div className="kiet-bg-secondary rounded-pill" style={{ width: '80px', height: '4px' }}></div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="row g-4 mb-3 pb-4">
          {statsData.map((stat) => {
            const Icon = stat.icon;
            return (
              <div className="col-lg-4 col-md-6" key={stat.id}>
                <div className="card hover-zoom-card border-0 shadow-sm rounded-4 h-100 bg-white hover-zoom-card">
                  <div className="card-body d-flex align-items-center justify-content-between p-4">
                    <div className="d-flex align-items-center justify-content-center p-3 rounded-4 bg-light">
                      <Icon size={32} className="kiet-text-tertiary" strokeWidth={1.5} />
                    </div>
                    <div className="text-end">
                      <p className="text-muted fw-bold mb-1" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>{stat.label}</p>
                      <h3 className="fw-bold kiet-text-tertiary mb-0 display-6">{stat.value}</h3>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Research Highlights */}
        <div className="mb-5 pb-3">
          <h4 className="fw-bold kiet-text-tertiary mb-4">Recent Research Highlights</h4>
          <div className="row g-4">
            {highlightsData.map((highlight) => (
              <div className="col-md-6" key={highlight.id}>
                <div 
                  className="card hover-zoom-card h-100 bg-white rounded-4 shadow-sm hover-zoom-card"
                  style={{ 
                    border: highlight.hasOrangeBorder ? '1px solid rgba(241, 91, 32, 0.4)' : '1px solid #f0f0f0',
                  }}
                >
                  <div className="card-body d-flex align-items-start p-4 gap-3">
                    <div className="mt-1">
                      <FileText size={20} className="kiet-text-tertiary" />
                    </div>
                    <div>
                      <h5 className="fw-bold kiet-text-tertiary fs-6 mb-2 lh-base">
                        {highlight.title}
                      </h5>
                      <p className="text-muted small mb-0">{highlight.publisher}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Yearly Links */}
        <div className="d-flex flex-column gap-3">
          {yearlyLinks.map((link, idx) => (
            <a 
              href="#" 
              key={idx}
              className="card hover-zoom-card text-decoration-none border shadow-sm rounded-3 bg-white hover-zoom-card"
              style={{ borderColor: '#f0f0f0' }}
            >
              <div className="card-body d-flex align-items-center p-3 gap-3">
                <FileText size={20} className="kiet-text-tertiary ms-2" />
                <span className="kiet-text-tertiary fw-medium">{link}</span>
              </div>
            </a>
          ))}
        </div>
      </div>

    </section>
  );
}

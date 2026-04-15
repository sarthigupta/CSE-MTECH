"use client";

import React from 'react';

const visionPoints = [
  "To achieve pre-eminence in providing skill-enabled technical education in the domain of Computer Science Engineering, the focus is on creating a strong academic environment that blends theoretical knowledge with practical expertise.",
  "This involves designing a curriculum that is industry-relevant, continuously updated, and aligned with emerging technologies such as artificial intelligence, data science, cybersecurity, and cloud computing.",
  "By incorporating hands-on projects, internships, and real-world problem-solving approaches, students are equipped not only with technical proficiency but also with critical thinking and innovation skills."
];

const missionPoints = [
  "To provide students with necessary skills and knowledge to meet current and future requirements using innovative teaching and learning approaches.",
  "To impart skill-based computer science and engineering education by adopting contemporary tools and technologies.",
  "To develop industry-academia alliance for practicing industry-oriented projects and internships to open new opportunities in industry, research, and entrepreneurship.",
  "To keep the intellectual capital of the department motivated for learning about technological changes by providing them with a conductive environment."
];

export default function ProgramDetails() {
  return (
    <section id="program-details" className="py-4" style={{ backgroundColor: '#fdfdfd' }}>
      <div className="container py-3">
        {/* Header */}
        <div className="text-center mb-3">
          <h2 className="display-6 fw-bold kiet-text-tertiary mb-3">Program Details</h2>
          <div className="d-flex justify-content-center">
            <div className="kiet-bg-secondary rounded-pill" style={{ width: '80px', height: '4px' }}></div>
          </div>
        </div>

        {/* Content Row */}
        <div className="row g-4 mt-2">
          {/* Vision */}
          <div className="col-md-6">
            <div className="card hover-zoom-card h-100 border border-light shadow-sm bg-white rounded-4 p-5">
              <h3 className="fw-bold kiet-text-tertiary mb-4 pb-2">Vision</h3>
              <ul className="list-unstyled mb-0 d-flex flex-column gap-4">
                {visionPoints.map((point, idx) => (
                  <li key={idx} className="d-flex align-items-start gap-3">
                    <div className="mt-2 flex-shrink-0 rounded-circle kiet-bg-secondary" style={{ width: '6px', height: '6px' }}></div>
                    <span className="text-muted lh-base" style={{ fontSize: '0.95rem' }}>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Mission */}
          <div className="col-md-6">
            <div className="card hover-zoom-card h-100 border border-light shadow-sm bg-white rounded-4 p-5">
              <h3 className="fw-bold kiet-text-tertiary mb-4 pb-2">Mission</h3>
              <ul className="list-unstyled mb-0 d-flex flex-column gap-4">
                {missionPoints.map((point, idx) => (
                  <li key={idx} className="d-flex align-items-start gap-3">
                    <div className="mt-2 flex-shrink-0 rounded-circle kiet-bg-secondary" style={{ width: '6px', height: '6px' }}></div>
                    <span className="text-muted lh-base" style={{ fontSize: '0.95rem' }}>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

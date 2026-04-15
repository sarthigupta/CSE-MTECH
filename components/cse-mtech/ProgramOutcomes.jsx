"use client";

import React from 'react';
import { Brain, FileSearch, Settings, BookOpen, Monitor, ShieldCheck, Users, Briefcase, Zap, GraduationCap } from 'lucide-react';

const outcomes = [
  {
    id: "PO1",
    title: "Advanced Knowledge",
    description: "Apply in-depth knowledge of computer science, including AI, data science, algorithms, and software systems, to solve complex problems.",
    icon: Brain
  },
  {
    id: "PO2",
    title: "Problem Analysis",
    description: "Identify, analyze, and formulate solutions for complex computing problems using logical reasoning and modern techniques.",
    icon: FileSearch
  },
  {
    id: "PO3",
    title: "Design & Development",
    description: "Design innovative and efficient computing systems, applications, or processes that meet specified needs with real-world constraints.",
    icon: Settings,
    highlight: true
  },
  {
    id: "PO4",
    title: "Research Capability",
    description: "Conduct research involving literature review, experimentation, and data analysis to generate meaningful insights and publishable outcomes.",
    icon: BookOpen
  },
  {
    id: "PO5",
    title: "Modern Tool Usage",
    description: "Use advanced tools, platforms, and technologies such as AI frameworks, cloud computing, DevOps, and HPC systems effectively.",
    icon: Monitor
  },
  {
    id: "PO6",
    title: "Professional Ethics",
    description: "Understand and apply ethical principles, intellectual property rights, and professional responsibilities in computing practices.",
    icon: ShieldCheck
  },
  {
    id: "PO7",
    title: "Communication Skills",
    description: "Communicate technical ideas effectively through reports, presentations, and collaboration in multidisciplinary teams.",
    icon: Users
  },
  {
    id: "PO8",
    title: "Project Management",
    description: "Apply management principles to plan, execute, and deliver projects efficiently in individual and team settings.",
    icon: Briefcase,
    highlight: true
  },
  {
    id: "PO9",
    title: "Industry Readiness",
    description: "Demonstrate practical skills through internships, projects, and industry exposure to perform effectively in professional environments.",
    icon: Zap
  },
  {
    id: "PO10",
    title: "Lifelong Learning",
    description: "Engage in continuous learning to adapt to rapidly evolving technologies and maintain professional competence.",
    icon: GraduationCap
  }
];

export default function ProgramOutcomes() {
  return (
    <section id="program-outcomes" className="py-4 bg-white">
      <div className="container py-3">
        {/* Header */}
        <div className="text-center mb-3">
          <h2 className="display-6 fw-bold kiet-text-tertiary mb-3">Program Outcomes</h2>
          <p className="text-muted fs-5 mx-auto mb-3" style={{ maxWidth: '800px' }}>
            10 crucial program outcomes designed to transform you into a global technology leader.
          </p>
        </div>

        {/* Horizontal Carousel */}
        <div 
          className="d-flex gap-4 pb-4 overflow-x-auto" 
          style={{ 
            scrollSnapType: 'x mandatory', 
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {/* Hide scrollbar */}
          <style dangerouslySetInnerHTML={{__html: `
            .overflow-x-auto::-webkit-scrollbar { display: none; }
          `}} />

          {outcomes.map((po) => {
            const Icon = po.icon;
            return (
              <div 
                key={po.id} 
                className="card hover-zoom-card h-100 bg-white rounded-4 shadow-sm flex-shrink-0"
                style={{ 
                  width: '300px', 
                  scrollSnapAlign: 'start',
                  border: po.highlight ? '1px solid rgba(241, 91, 32, 0.4)' : '1px solid #f0f0f0',
                }}
              >
                <div className="card-body p-4 d-flex flex-column">
                  {/* Top Row: Icon & PO number */}
                  <div className="d-flex justify-content-between align-items-start mb-4">
                    <div 
                      className="d-flex align-items-center justify-content-center rounded-3" 
                      style={{ 
                        width: '48px', height: '48px', 
                        backgroundColor: po.highlight ? '#1c2e4a' : '#f8f9fa' 
                      }}
                    >
                      <Icon 
                        size={24} 
                        className={po.highlight ? 'text-white' : 'kiet-text-tertiary'} 
                      />
                    </div>
                    <span 
                      className="fw-bold" 
                      style={{ 
                        fontSize: '0.85rem', 
                        color: po.highlight ? '#f15b20' : '#dee2e6' 
                      }}
                    >
                      {po.id}
                    </span>
                  </div>

                  <h5 className="fw-bold kiet-text-tertiary fs-6 mb-3">{po.title}</h5>
                  <p className="text-muted small mb-0 lh-lg" style={{ textAlign: 'justify' }}>
                    {po.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

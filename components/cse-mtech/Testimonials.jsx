"use client";

import React, { useRef, useState } from 'react';

const testimonials = [
  {
    id: 1,
    name: "Sakshi",
    role: "Data Scientist",
    quote: "KIET's DGX supercomputing center gave me access to cutting-edge technology. The faculty guidance and peer learning environment accelerated my professional development significantly.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80",
    rating: 5
  },
  {
    id: 2,
    name: "Abhishek",
    role: "Assistant Professor",
    quote: "The research opportunities and collaboration with industry experts during the M.Tech program gave me a significant advantage. The faculty are genuinely committed educators.",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=500&q=80",
    rating: 5
  },
  {
    id: 3,
    name: "Neha",
    role: "ML Engineer",
    quote: "The M.Tech program at KIET provided me with comprehensive knowledge in AI and ML. The hands-on projects and industry mentorship were invaluable in my career growth.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80",
    rating: 5
  }
];

export default function Testimonials() {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(1); // 0, 1, 2 for the dots

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollPosition = scrollRef.current.scrollLeft;
      const width = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
      const index = Math.round((scrollPosition / width) * (testimonials.length - 1));
      setActiveIndex(index);
    }
  };

  return (
    <section id="testimonials" className="py-4" style={{ backgroundColor: '#fdfdfd' }}>
      <div className="container py-3">
        {/* Header */}
        <div className="text-center mb-3 pb-3">
          <h2 className="display-6 fw-bold kiet-text-tertiary mb-3">Student Testimonials</h2>
          <div className="d-flex justify-content-center">
            <div className="kiet-bg-secondary rounded-pill" style={{ width: '80px', height: '4px' }}></div>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="position-relative">
          {/* Hide scrollbar */}
          <style dangerouslySetInnerHTML={{__html: `
            .test-scroll::-webkit-scrollbar { display: none; }
          `}} />

          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="d-flex gap-4 pb-4 overflow-x-auto test-scroll"
            style={{ 
              scrollSnapType: 'x mandatory', 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            {testimonials.map((test) => (
              <div 
                key={test.id} 
                className="card hover-zoom-card border border-light shadow-sm flex-shrink-0 bg-white rounded-4 overflow-hidden"
                style={{ width: 'min(100%, 450px)', scrollSnapAlign: 'center' }}
              >
                <div className="row g-0 h-100">
                  {/* Left Column Image */}
                  <div className="col-4 position-relative" style={{ minHeight: '250px' }}>
                    <img 
                      src={test.image} 
                      alt={test.name} 
                      className="img-fluid h-100 w-100 object-fit-cover"
                      style={{ borderTopLeftRadius: 'var(--bs-border-radius-xl)', borderBottomLeftRadius: 'var(--bs-border-radius-xl)' }}
                    />
                  </div>
                  
                  {/* Right Column Content */}
                  <div className="col-8 d-flex flex-column">
                    <div className="card-body p-4 pb-3 d-flex flex-column h-100 justify-content-between">
                      
                      <div>
                        {/* Rating Stars */}
                        <div className="mb-3 d-flex gap-1 kiet-text-secondary">
                          {[...Array(test.rating)].map((_, i) => (
                            <svg key={i} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                          ))}
                        </div>

                        {/* Quote Text */}
                        <p className="text-muted fst-italic" style={{ fontSize: '0.85rem', lineHeight: '1.6' }}>
                          "{test.quote}"
                        </p>
                      </div>

                      {/* Author Info */}
                      <div className="mt-3 pt-2">
                        <h6 className="fw-bold kiet-text-tertiary mb-1" style={{ fontSize: '0.9rem' }}>{test.name}</h6>
                        <p className="text-muted small mb-0" style={{ fontSize: '0.75rem' }}>{test.role}</p>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Pagination Indicator Dots */}
        <div className="d-flex justify-content-center gap-2 mt-2">
          {testimonials.map((_, idx) => (
            <div 
              key={idx}
              className={`rounded-pill transition-all ${idx === activeIndex ? 'kiet-bg-secondary' : 'bg-light border'}`}
              style={{ 
                width: idx === activeIndex ? '24px' : '8px', 
                height: '8px',
                cursor: 'pointer'
              }}
              onClick={() => {
                const node = scrollRef.current;
                const width = node.scrollWidth / testimonials.length;
                node.scrollTo({ left: width * idx, behavior: 'smooth' });
              }}
            ></div>
          ))}
        </div>

      </div>
    </section>
  );
}

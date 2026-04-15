"use client";

import React from 'react';

const placementData = [
  { id: 1, batch: "2024-2025", avg: "5.95 LPA", highest: "24.23 LPA", percent: "90%" },
  { id: 2, batch: "2023-2024", avg: "6.15 LPA", highest: "60 LPA", percent: "79.24%" },
];

export default function Placement() {
  return (
    <section id="placement" className="py-4 bg-white">
      <div className="container py-3">
        {/* Header */}
        <div className="text-center mb-3">
          <h2 className="display-6 fw-bold kiet-text-tertiary mb-3">Placement Statistics</h2>
          <div className="d-flex justify-content-center">
            <div className="kiet-bg-secondary rounded-pill" style={{ width: '80px', height: '4px' }}></div>
          </div>
          <p className="text-muted mx-auto mt-4" style={{ maxWidth: '750px', lineHeight: '1.8' }}>
            The postgraduates of the CSE Department consistently secure top-tier placements across industry-leading organizations, reflecting our commitment to academic excellence and industry relevance.
          </p>
        </div>

        {/* Table Container */}
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card hover-zoom-card border-0 shadow-sm rounded-4 overflow-hidden">
              <div className="table-responsive">
                <table className="table table-borderless table-hover text-center mb-0 align-middle">
                  <thead className="kiet-bg-tertiary text-white">
                    <tr>
                      <th className="py-4 fw-medium" style={{ backgroundColor: 'inherit', color: 'inherit', width: '10%' }}>S.No</th>
                      <th className="py-4 fw-medium" style={{ backgroundColor: 'inherit', color: 'inherit', width: '25%' }}>Batch</th>
                      <th className="py-4 fw-medium" style={{ backgroundColor: 'inherit', color: 'inherit', width: '20%' }}>Average Package</th>
                      <th className="py-4 fw-medium" style={{ backgroundColor: 'inherit', color: 'inherit', width: '20%' }}>Highest Package</th>
                      <th className="py-4 fw-medium" style={{ backgroundColor: 'inherit', color: 'inherit', width: '25%' }}>Percentage of Placement</th>
                    </tr>
                  </thead>
                  <tbody>
                    {placementData.map((row, idx) => (
                      <tr 
                        key={row.id} 
                        className={idx !== placementData.length - 1 ? "border-bottom border-light" : ""}
                      >
                        <td className="py-4 fw-medium kiet-text-tertiary bg-white">{row.id}</td>
                        <td className="py-4 fw-bold kiet-text-tertiary bg-white">{row.batch}</td>
                        <td className="py-4 fw-bold kiet-text-tertiary bg-white">{row.avg}</td>
                        <td className="py-4 fw-bold kiet-text-tertiary bg-white">{row.highest}</td>
                        <td className="py-4 fw-bold kiet-text-tertiary bg-white">{row.percent}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

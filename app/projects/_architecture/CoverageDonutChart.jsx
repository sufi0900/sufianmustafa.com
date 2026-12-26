"use client";

import React, { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export default function CoverageDonutChart({ data, centerLabel, centerValue }) {
  const [activeIdx, setActiveIdx] = useState(null);
  const total = data.reduce((acc, item) => acc + item.value, 0) || 1;
  const focused = activeIdx !== null ? data[activeIdx] : null;

  const displayValue = focused
    ? `${Math.round((focused.value / total) * 100)}%`
    : centerValue;
  const displayLabel = focused ? focused.name : centerLabel;

  return (
    <div className="arch-donut-card">
      <div className="arch-donut-chart-box">
        <ResponsiveContainer width="100%" height={270}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={74}
              outerRadius={112}
              paddingAngle={2.5}
              stroke="#0d1117"
              strokeWidth={2}
              isAnimationActive={true}
              animationDuration={420}
              onMouseEnter={(_, idx) => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
            >
              {data.map((entry, idx) => {
                const isDimmed = activeIdx !== null && activeIdx !== idx;
                return (
                  <Cell
                    key={entry.name}
                    fill={entry.color}
                    fillOpacity={isDimmed ? 0.35 : 1}
                    style={{ cursor: "pointer", transition: "fill-opacity 200ms ease" }}
                  />
                );
              })}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        <div className="arch-donut-center" aria-hidden="true">
          <span className="arch-donut-center-val">{displayValue}</span>
          <span className="arch-donut-center-lbl">{displayLabel}</span>
        </div>
      </div>

      <div className="arch-donut-legend">
        {data.map((item, idx) => {
          const pct = Math.round((item.value / total) * 100);
          const isActive = activeIdx === idx;
          return (
            <div
              key={item.name}
              className={`arch-donut-row ${isActive ? "arch-donut-row--active" : ""}`}
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
            >
              <div className="arch-donut-row-top">
                <div className="arch-donut-row-left">
                  <span
                    className="arch-donut-dot"
                    style={{ background: item.color }}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="arch-donut-name">{item.name}</div>
                    {item.detail && <div className="arch-donut-detail">{item.detail}</div>}
                  </div>
                </div>
                <div className="arch-donut-pct-col">
                  <span className="arch-donut-pct">{pct}%</span>
                  <span className="arch-donut-metric">
                    {item.statLabel || item.metric || `${item.value} units`}
                  </span>
                </div>
              </div>
              <div className="arch-donut-bar-track" aria-hidden="true">
                <div
                  className="arch-donut-bar-fill"
                  style={{ width: `${pct}%`, background: item.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

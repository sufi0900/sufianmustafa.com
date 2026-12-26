"use client";

import React, { useState } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div
      style={{
        background: "rgba(10, 17, 34, 0.96)",
        border: "1px solid rgba(148, 163, 184, 0.28)",
        borderRadius: 10,
        padding: "8px 12px",
        color: "#f8fafc",
        fontSize: "0.78rem",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.45)",
      }}
    >
      <div style={{ fontWeight: 800, marginBottom: 2 }}>{item.name}</div>
      <div style={{ color: "#cbd5e1" }}>
        {item.statLabel} ({item.percent}%)
      </div>
    </div>
  );
}

export default function CoverageDonutChart({
  data,
  centerValue,
  centerLabel,
}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const activeItem = activeIndex !== null ? data[activeIndex] : null;

  return (
    <div className="arch-donut-card">
      <div className="arch-donut-chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={104}
              paddingAngle={3}
              stroke="rgba(5, 10, 24, 0.9)"
              strokeWidth={2}
              onMouseEnter={(_, idx) => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {data.map((entry, idx) => (
                <Cell
                  key={entry.name}
                  fill={entry.color}
                  opacity={activeIndex === null || activeIndex === idx ? 1 : 0.45}
                  style={{ cursor: "pointer", transition: "opacity 180ms ease-out" }}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="arch-donut-center">
          <span className="arch-donut-val">
            {activeItem ? `${activeItem.percent}%` : centerValue}
          </span>
          <span className="arch-donut-lbl">
            {activeItem ? activeItem.shortName : centerLabel}
          </span>
        </div>
      </div>

      <div className="arch-legend-list">
        {data.map((item, idx) => (
          <div
            key={item.name}
            className={`arch-legend-row ${
              activeIndex === idx ? "arch-legend-row--active" : ""
            }`}
            onMouseEnter={() => setActiveIndex(idx)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <div className="arch-legend-left">
              <span
                className="arch-legend-dot"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <div>
                <span className="arch-legend-name">{item.name}</span>
                <span className="arch-legend-sub">{item.detail}</span>
              </div>
            </div>
            <span className="arch-legend-stat">
              {item.statLabel} · {item.percent}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";

interface ChartDataPoint {
  label: string;
  value: number;
}

interface PathogenChartProps {
  data: ChartDataPoint[];
  height?: number;
  lineColor?: string;
  fillColor?: string;
  yMax?: number;
}

export default function PathogenChart({
  data,
  height = 200,
  lineColor = "rgb(6, 182, 212)",
  fillColor = "rgba(6, 182, 212, 0.05)",
  yMax = 100
}: PathogenChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // SVG dimensions
  const svgWidth = 500;
  const svgHeight = height;
  const paddingX = 40;
  const paddingY = 20;

  // Calculate coordinates
  const chartWidth = svgWidth - paddingX * 2;
  const chartHeight = svgHeight - paddingY * 2;

  const points = data.map((d, index) => {
    const x = paddingX + (index / (data.length - 1)) * chartWidth;
    // Invert Y coordinate (0 at the top, svgHeight at the bottom)
    const y = svgHeight - paddingY - (d.value / yMax) * chartHeight;
    return { x, y, label: d.label, value: d.value };
  });

  // Build SVG path
  let pathD = "";
  if (points.length > 0) {
    pathD = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      // Curved line calculations (cubic bezier approximation)
      const prev = points[i - 1];
      const curr = points[i];
      const cpX1 = prev.x + (curr.x - prev.x) / 2;
      const cpY1 = prev.y;
      const cpX2 = prev.x + (curr.x - prev.x) / 2;
      const cpY2 = curr.y;
      pathD += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${curr.x} ${curr.y}`;
    }
  }

  // Build Fill Path (closed at bottom)
  let fillD = "";
  if (points.length > 0) {
    fillD = `${pathD} L ${points[points.length - 1].x} ${svgHeight - paddingY} L ${points[0].x} ${svgHeight - paddingY} Z`;
  }

  // Handle Mouse Hover
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    if (!containerRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const relativeX = (clientX / rect.width) * svgWidth;

    // Find nearest point
    let closestIndex = 0;
    let minDistance = Infinity;

    points.forEach((pt, index) => {
      const distance = Math.abs(pt.x - relativeX);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    setHoveredIndex(closestIndex);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="w-full h-auto select-none overflow-visible"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={lineColor} stopOpacity={0.25} />
            <stop offset="100%" stopColor={lineColor} stopOpacity={0.0} />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
          const y = paddingY + ratio * chartHeight;
          const val = Math.round(yMax * (1 - ratio));
          return (
            <g key={idx}>
              <line
                x1={paddingX}
                y1={y}
                x2={svgWidth - paddingX}
                y2={y}
                stroke="currentColor"
                className="text-neutral-800/20 dark:text-neutral-200/5"
                strokeWidth={1}
                strokeDasharray="4 4"
              />
              <text
                x={paddingX - 10}
                y={y + 4}
                className="text-[9px] font-mono text-muted-foreground text-right"
                textAnchor="end"
              >
                {val}
              </text>
            </g>
          );
        })}

        {/* Shimmer/Fill Area */}
        <motion.path
          d={fillD}
          fill="url(#chartGradient)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />

        {/* Path Line */}
        <motion.path
          d={pathD}
          fill="transparent"
          stroke={lineColor}
          strokeWidth={2}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />

        {/* Nodes and interactions */}
        {points.map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.x}
            cy={pt.y}
            r={hoveredIndex === idx ? 5 : 2}
            className="transition-all duration-150"
            fill={hoveredIndex === idx ? lineColor : "currentColor"}
            stroke={hoveredIndex === idx ? "hsl(var(--background))" : "transparent"}
            strokeWidth={1.5}
          />
        ))}

        {/* Tracking helper line */}
        {hoveredIndex !== null && (
          <line
            x1={points[hoveredIndex].x}
            y1={paddingY}
            x2={points[hoveredIndex].x}
            y2={svgHeight - paddingY}
            stroke="currentColor"
            className="text-muted-foreground/30"
            strokeWidth={1}
            strokeDasharray="2 2"
          />
        )}

        {/* Dates label line */}
        {points.map((pt, idx) => {
          // Show every 2nd label to prevent overlaps
          if (idx % 2 !== 0 && idx !== points.length - 1) return null;
          return (
            <text
              key={idx}
              x={pt.x}
              y={svgHeight - 2}
              className="text-[9px] font-mono text-muted-foreground"
              textAnchor="middle"
            >
              {pt.label}
            </text>
          );
        })}
      </svg>

      {/* Floating HTML Tooltip */}
      {hoveredIndex !== null && (
        <div
          className="absolute z-10 p-2 text-xs rounded-lg glass border border-white/10 shadow-lg pointer-events-none transform -translate-x-1/2 -translate-y-12"
          style={{
            left: `${(points[hoveredIndex].x / svgWidth) * 100}%`,
            top: `${(points[hoveredIndex].y / svgHeight) * 100}%`
          }}
        >
          <div className="font-semibold text-foreground">
            {data[hoveredIndex].label}
          </div>
          <div className="text-[10px] text-primary font-mono mt-0.5">
            Pathogen Load: {data[hoveredIndex].value} copies/ml
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { ProfileLevel } from '../types/contracts';

interface ProfileChartProps {
  title: string;
  variableKey: 'temperature' | 'salinity' | 'oxygen';
  unit: string;
  color: string;
  levels: ProfileLevel[];
  minVal?: number;
  maxVal?: number;
}

export const ProfileChart: React.FC<ProfileChartProps> = ({
  title,
  variableKey,
  unit,
  color,
  levels,
  minVal,
  maxVal
}) => {
  const [hoverLevel, setHoverLevel] = useState<ProfileLevel | null>(null);

  // Filter levels that contain valid value for this variable
  const validLevels = levels.filter(
    (l) => l[variableKey] !== undefined && l[variableKey] !== null && !isNaN(l[variableKey]!)
  );

  if (validLevels.length === 0) {
    return (
      <div style={{
        padding: '10px',
        textAlign: 'center',
        background: 'rgba(0,0,0,0.2)',
        borderRadius: '6px',
        border: '1px dashed var(--border-subtle)',
        color: 'var(--text-dim)',
        fontSize: '10px'
      }}>
        No {title.toLowerCase()} measurement data in float record.
      </div>
    );
  }

  // Calculate value domain
  const rawValues = validLevels.map((l) => l[variableKey]!);
  const dataMin = minVal !== undefined ? minVal : Math.floor(Math.min(...rawValues) * 0.95);
  const dataMax = maxVal !== undefined ? maxVal : Math.ceil(Math.max(...rawValues) * 1.05);

  const maxDepth = Math.max(...validLevels.map((l) => l.depthMeters), 100);

  // SVG Chart Dimensions
  const svgWidth = 260;
  const svgHeight = 160;
  const margin = { top: 15, right: 15, bottom: 25, left: 35 };
  const plotWidth = svgWidth - margin.left - margin.right;
  const plotHeight = svgHeight - margin.top - margin.bottom;

  // Scale Functions: X = Parameter Value, Y = Depth (0 at top, maxDepth at bottom)
  const getX = (val: number) => {
    const range = dataMax - dataMin || 1;
    return margin.left + Math.max(0, Math.min(1, (val - dataMin) / range)) * plotWidth;
  };

  const getY = (depth: number) => {
    return margin.top + (depth / maxDepth) * plotHeight;
  };

  // Build SVG Path
  const points = validLevels.map((l) => `${getX(l[variableKey]!)},${getY(l.depthMeters)}`).join(' ');

  return (
    <div
      className="glass-panel"
      style={{
        padding: '10px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        background: 'rgba(15, 23, 42, 0.6)'
      }}
    >
      {/* Chart Title Readout */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px' }}>
        <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>{title}</span>
        <span className="mono" style={{ color: color, fontWeight: 700 }}>
          {hoverLevel
            ? `${hoverLevel[variableKey]} ${unit} @ ${hoverLevel.depthMeters}m`
            : `${validLevels[0][variableKey]} ${unit} (Surface)`}
        </span>
      </div>

      {/* Interactive SVG Chart */}
      <svg
        width="100%"
        height={svgHeight}
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        style={{ overflow: 'visible' }}
        onMouseLeave={() => setHoverLevel(null)}
      >
        {/* Background Grid Lines */}
        {[0, maxDepth * 0.25, maxDepth * 0.5, maxDepth * 0.75, maxDepth].map((d) => (
          <g key={d}>
            <line
              x1={margin.left}
              y1={getY(d)}
              x2={margin.left + plotWidth}
              y2={getY(d)}
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="2 2"
            />
            <text
              x={margin.left - 4}
              y={getY(d) + 3}
              fill="var(--text-dim)"
              fontSize="8"
              fontFamily="monospace"
              textAnchor="end"
            >
              {Math.round(d)}m
            </text>
          </g>
        ))}

        {/* Profile Polyline Curve */}
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />

        {/* Data Point Nodes */}
        {validLevels.map((lvl) => {
          const px = getX(lvl[variableKey]!);
          const py = getY(lvl.depthMeters);
          const isHovered = hoverLevel?.depthMeters === lvl.depthMeters;

          return (
            <g key={lvl.depthMeters}>
              <circle
                cx={px}
                cy={py}
                r={isHovered ? '5' : '3'}
                fill={isHovered ? '#ffffff' : color}
                stroke="rgba(0,0,0,0.5)"
                strokeWidth="1"
                style={{ cursor: 'pointer', transition: 'r 0.15s ease' }}
                onMouseEnter={() => setHoverLevel(lvl)}
              />
            </g>
          );
        })}

        {/* Hover Crosshair Guide */}
        {hoverLevel && (
          <g>
            <line
              x1={margin.left}
              y1={getY(hoverLevel.depthMeters)}
              x2={margin.left + plotWidth}
              y2={getY(hoverLevel.depthMeters)}
              stroke="rgba(255,255,255,0.3)"
              strokeDasharray="3 3"
            />
            <line
              x1={getX(hoverLevel[variableKey]!)}
              y1={margin.top}
              x2={getX(hoverLevel[variableKey]!)}
              y2={margin.top + plotHeight}
              stroke="rgba(255,255,255,0.3)"
              strokeDasharray="3 3"
            />
          </g>
        )}

        {/* Bottom X-Axis Axis Scale */}
        <text x={margin.left} y={svgHeight - 4} fill="var(--text-dim)" fontSize="8" fontFamily="monospace">
          {dataMin} {unit}
        </text>
        <text x={margin.left + plotWidth} y={svgHeight - 4} fill="var(--text-dim)" fontSize="8" fontFamily="monospace" textAnchor="end">
          {dataMax} {unit}
        </text>
      </svg>
    </div>
  );
};

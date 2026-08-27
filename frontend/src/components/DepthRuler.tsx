import React from 'react';
import { Layers } from 'lucide-react';

interface DepthRulerProps {
  depthMeters: number;
}

// Ocean depth zones configuration
const ZONES = [
  { label: 'SUNLIGHT', abbr: 'EPIPELAGIC', minM: 0, maxM: 200, color: '#38bdf8', textColor: '#e0f2fe' },
  { label: 'TWILIGHT', abbr: 'MESOPELAGIC', minM: 200, maxM: 1000, color: '#818cf8', textColor: '#e0e7ff' },
  { label: 'MIDNIGHT', abbr: 'BATHYPELAGIC', minM: 1000, maxM: 4000, color: '#1e40af', textColor: '#bfdbfe' },
  { label: 'ABYSSAL', abbr: 'ABYSSOPELAGIC', minM: 4000, maxM: 6000, color: '#0f172a', textColor: '#94a3b8' },
];

const TICKS = [0, 50, 100, 200, 500, 1000, 2000];
const MAX_DEPTH = 2000; // Ruler max for display

export const DepthRuler: React.FC<DepthRulerProps> = ({ depthMeters }) => {
  const SVG_HEIGHT = 200;
  const SVG_WIDTH = 80;
  const RULER_X = 34;
  const RULER_W = 14;

  const getY = (d: number) => Math.min(SVG_HEIGHT, (Math.min(d, MAX_DEPTH) / MAX_DEPTH) * SVG_HEIGHT);

  const activeZone = ZONES.find(z => depthMeters >= z.minM && depthMeters < z.maxM) || ZONES[ZONES.length - 1];

  return (
    <div
      aria-label="Ocean Depth Zone Ruler"
      style={{
        position: 'absolute',
        bottom: '20px',
        right: '18px',
        background: 'rgba(2, 8, 20, 0.82)',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        borderRadius: '10px',
        padding: '10px 8px 10px 4px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '6px',
        backdropFilter: 'blur(8px)',
        zIndex: 30,
        minWidth: '90px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', paddingLeft: '4px', fontSize: '8px', color: '#64748b', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
        <Layers size={9} color="#38bdf8" />
        DEPTH RULER
      </div>

      {/* SVG Ruler */}
      <svg width={SVG_WIDTH} height={SVG_HEIGHT} viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`} style={{ overflow: 'visible' }}>
        {/* Zone bands */}
        {ZONES.slice(0, 3).map((zone) => {
          const y1 = getY(zone.minM);
          const y2 = getY(Math.min(zone.maxM, MAX_DEPTH));
          return (
            <rect
              key={zone.label}
              x={RULER_X}
              y={y1}
              width={RULER_W}
              height={y2 - y1}
              fill={zone.color}
              opacity={0.6}
            />
          );
        })}

        {/* Ruler border */}
        <rect x={RULER_X} y={0} width={RULER_W} height={SVG_HEIGHT} fill="none" stroke="rgba(100,140,200,0.3)" strokeWidth="1" rx="2" />

        {/* Tick marks and depth labels */}
        {TICKS.map((depth) => {
          const y = getY(depth);
          const isActive = depthMeters >= depth && depthMeters < (TICKS[TICKS.indexOf(depth) + 1] ?? MAX_DEPTH + 1);
          return (
            <g key={depth}>
              <line
                x1={RULER_X - 4}
                y1={y}
                x2={RULER_X + RULER_W + 2}
                y2={y}
                stroke={isActive ? '#38bdf8' : 'rgba(100,160,200,0.4)'}
                strokeWidth={isActive ? 1.5 : 0.8}
              />
              <text
                x={RULER_X - 6}
                y={y + 3}
                fill={isActive ? '#38bdf8' : '#475569'}
                fontSize="7"
                fontFamily="monospace"
                textAnchor="end"
                fontWeight={isActive ? '700' : '400'}
              >
                {depth === 0 ? '0m' : `${depth >= 1000 ? `${depth / 1000}k` : depth}m`}
              </text>
            </g>
          );
        })}

        {/* Active depth pointer */}
        {depthMeters > 0 && (
          <g>
            <polygon
              points={`${RULER_X - 1},${getY(depthMeters)} ${RULER_X + RULER_W + 4},${getY(depthMeters) - 4} ${RULER_X + RULER_W + 4},${getY(depthMeters) + 4}`}
              fill="#f97316"
              opacity={0.9}
            />
            <line
              x1={RULER_X}
              y1={getY(depthMeters)}
              x2={RULER_X + RULER_W}
              y2={getY(depthMeters)}
              stroke="#f97316"
              strokeWidth="1.5"
            />
          </g>
        )}
      </svg>

      {/* Active Zone Label */}
      <div style={{ paddingLeft: '4px', fontSize: '8px', fontWeight: 700, color: activeZone.textColor, textTransform: 'uppercase', letterSpacing: '0.05em', lineHeight: '1.2', maxWidth: '88px' }}>
        {activeZone.abbr}
        <div style={{ color: '#64748b', fontWeight: 400, fontSize: '7px', marginTop: '1px' }}>{activeZone.label} ZONE</div>
      </div>

      {/* Depth Exaggeration Badge */}
      {depthMeters > 0 && (
        <div style={{
          padding: '2px 6px',
          background: 'rgba(249, 115, 22, 0.15)',
          border: '1px solid rgba(249, 115, 22, 0.4)',
          borderRadius: '4px',
          fontSize: '7px',
          color: '#f97316',
          fontWeight: 700,
          letterSpacing: '0.04em',
          textAlign: 'center',
          width: '100%',
          boxSizing: 'border-box'
        }}>
          VISUAL DEPTH<br />EXAGGERATION 5×
        </div>
      )}

      {/* Provenance Tag */}
      <div style={{ fontSize: '6.5px', color: '#334155', textAlign: 'center', width: '100%', letterSpacing: '0.03em' }}>
        DEMONSTRATION DATA
      </div>
    </div>
  );
};

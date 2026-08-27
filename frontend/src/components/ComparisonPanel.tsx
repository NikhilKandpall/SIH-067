import React, { useState } from 'react';
import { ComparisonResult, ComparisonLevel } from '../types/contracts';
import { VARIABLE_REGISTRY } from '../types/variables';
import { GitCompare, X, BarChart3, ShieldCheck } from 'lucide-react';

interface ComparisonPanelProps {
  comparison: ComparisonResult;
  onClose: () => void;
}

export const ComparisonPanel: React.FC<ComparisonPanelProps> = ({ comparison, onClose }) => {
  const [hoverLevel, setHoverLevel] = useState<ComparisonLevel | null>(null);

  const varMeta = VARIABLE_REGISTRY[comparison.variable];
  const unit = varMeta ? varMeta.units : '';

  const validLevels = comparison.levels.filter((l) => l.modelValue !== null && l.observationValue !== null);

  const maxDepth = Math.max(...comparison.levels.map((l) => l.depthMeters), 100);

  // Determine numerical range across both model and observation values
  const allVals = validLevels.flatMap((l) => [l.modelValue!, l.observationValue!]);
  const minVal = allVals.length > 0 ? Math.floor(Math.min(...allVals) * 0.95) : 0;
  const maxVal = allVals.length > 0 ? Math.ceil(Math.max(...allVals) * 1.05) : 35;

  // SVG dimensions
  const svgWidth = 320;
  const svgHeight = 220;
  const margin = { top: 20, right: 20, bottom: 30, left: 40 };
  const plotWidth = svgWidth - margin.left - margin.right;
  const plotHeight = svgHeight - margin.top - margin.bottom;

  const getX = (val: number) => {
    const range = maxVal - minVal || 1;
    return margin.left + Math.max(0, Math.min(1, (val - minVal) / range)) * plotWidth;
  };

  const getY = (depth: number) => {
    return margin.top + (depth / maxDepth) * plotHeight;
  };

  const modelPoints = validLevels.map((l) => `${getX(l.modelValue!)},${getY(l.depthMeters)}`).join(' ');
  const obsPoints = validLevels.map((l) => `${getX(l.observationValue!)},${getY(l.depthMeters)}`).join(' ');

  return (
    <div
      aria-label="Model vs Observation Scientific Comparison Panel"
      className="glass-panel"
      style={{
        position: 'fixed',
        top: '70px',
        right: '370px',
        width: '380px',
        maxHeight: 'calc(100vh - 90px)',
        zIndex: 50,
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        overflowY: 'auto',
        boxShadow: '0 12px 36px rgba(0,0,0,0.6)',
        border: '1px solid rgba(56, 189, 248, 0.3)'
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <GitCompare size={16} color="#38bdf8" />
          <h2 style={{ fontSize: '13px', fontWeight: 700, margin: 0, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Model vs Observation Comparison
          </h2>
        </div>
        <button
          onClick={onClose}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
        >
          <X size={16} />
        </button>
      </div>

      {/* Metadata & Coordinate Chain */}
      <div style={{ fontSize: '11px', display: 'flex', flexDirection: 'column', gap: '4px', background: 'rgba(0,0,0,0.2)', padding: '8px', borderRadius: '6px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-dim)' }}>FLOAT / PLATFORM:</span>
          <span className="mono" style={{ fontWeight: 700, color: '#f97316' }}>{comparison.platformId}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-dim)' }}>COORDINATES:</span>
          <span className="mono" style={{ color: '#38bdf8' }}>{comparison.lat.toFixed(2)}°N, {comparison.lon.toFixed(2)}°E</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-dim)' }}>VARIABLE:</span>
          <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{varMeta?.name || comparison.variable}</span>
        </div>
      </div>

      {/* Dual Curve Chart Legend */}
      <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '10px', background: 'rgba(255,255,255,0.03)', padding: '6px', borderRadius: '4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <div style={{ width: '12px', height: '3px', background: '#38bdf8', borderRadius: '2px' }} />
          <span style={{ color: '#38bdf8', fontWeight: 600 }}>MODEL SLICE</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <div style={{ width: '12px', height: '3px', background: '#f97316', borderRadius: '2px' }} />
          <span style={{ color: '#f97316', fontWeight: 600 }}>ARGO IN-SITU</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <div style={{ width: '8px', height: '8px', background: '#f43f5e', borderRadius: '2px' }} />
          <span style={{ color: '#f43f5e', fontWeight: 600 }}>DELTA Δ</span>
        </div>
      </div>

      {/* Interactive SVG Profile Curve Comparison */}
      <div style={{ position: 'relative', width: '100%', background: 'rgba(0,0,0,0.3)', borderRadius: '6px', padding: '6px' }}>
        <svg
          width="100%"
          height={svgHeight}
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          onMouseLeave={() => setHoverLevel(null)}
        >
          {/* Depth Grid Lines */}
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
              <text x={margin.left - 4} y={getY(d) + 3} fill="var(--text-dim)" fontSize="8" fontFamily="monospace" textAnchor="end">
                {Math.round(d)}m
              </text>
            </g>
          ))}

          {/* Model Curve */}
          <polyline fill="none" stroke="#38bdf8" strokeWidth="2.5" points={modelPoints} />
          {/* Observation Curve */}
          <polyline fill="none" stroke="#f97316" strokeWidth="2.5" points={obsPoints} />

          {/* Paired Points & Hover Target */}
          {validLevels.map((lvl) => {
            const mx = getX(lvl.modelValue!);
            const ox = getX(lvl.observationValue!);
            const y = getY(lvl.depthMeters);
            const isHovered = hoverLevel?.depthMeters === lvl.depthMeters;

            return (
              <g key={lvl.depthMeters}>
                {/* Difference connector line */}
                <line x1={mx} y1={y} x2={ox} y2={y} stroke="#f43f5e" strokeWidth="2" strokeOpacity="0.7" />
                <circle cx={mx} cy={y} r={isHovered ? 5 : 3} fill="#38bdf8" onMouseEnter={() => setHoverLevel(lvl)} style={{ cursor: 'pointer' }} />
                <circle cx={ox} cy={y} r={isHovered ? 5 : 3} fill="#f97316" onMouseEnter={() => setHoverLevel(lvl)} style={{ cursor: 'pointer' }} />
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
                stroke="rgba(255,255,255,0.4)"
                strokeDasharray="3 3"
              />
            </g>
          )}

          {/* X Axis Bounds */}
          <text x={margin.left} y={svgHeight - 4} fill="var(--text-dim)" fontSize="8" fontFamily="monospace">
            {minVal} {unit}
          </text>
          <text x={margin.left + plotWidth} y={svgHeight - 4} fill="var(--text-dim)" fontSize="8" fontFamily="monospace" textAnchor="end">
            {maxVal} {unit}
          </text>
        </svg>

        {/* Hover Readout Tooltip Box */}
        {hoverLevel && (
          <div
            className="mono"
            style={{
              marginTop: '6px',
              padding: '6px 10px',
              background: 'rgba(15, 23, 42, 0.9)',
              borderRadius: '4px',
              border: '1px solid #38bdf8',
              fontSize: '10px',
              display: 'flex',
              justifyContent: 'space-between'
            }}
          >
            <span>STRATUM: {hoverLevel.depthMeters}m</span>
            <span style={{ color: '#38bdf8' }}>MODEL: {hoverLevel.modelValue} {unit}</span>
            <span style={{ color: '#f97316' }}>OBS: {hoverLevel.observationValue} {unit}</span>
            <span style={{ color: '#f43f5e', fontWeight: 700 }}>
              Δ: {hoverLevel.difference !== null && hoverLevel.difference > 0 ? `+${hoverLevel.difference}` : hoverLevel.difference} {unit}
            </span>
          </div>
        )}
      </div>

      {/* Summary Statistics Readout Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <BarChart3 size={12} color="#38bdf8" />
          <span>STATISTICAL ERROR METRICS</span>
        </div>

        {comparison.statistics.pairedCount >= 3 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', textAlign: 'center' }}>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '6px', borderRadius: '4px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '9px', color: 'var(--text-dim)' }}>MEAN BIAS</div>
              <div className="mono" style={{ fontSize: '13px', fontWeight: 700, color: comparison.statistics.bias! >= 0 ? '#38bdf8' : '#f43f5e' }}>
                {comparison.statistics.bias! > 0 ? `+${comparison.statistics.bias}` : comparison.statistics.bias} {unit}
              </div>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '6px', borderRadius: '4px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '9px', color: 'var(--text-dim)' }}>RMSE</div>
              <div className="mono" style={{ fontSize: '13px', fontWeight: 700, color: '#f97316' }}>
                {comparison.statistics.rmse} {unit}
              </div>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '6px', borderRadius: '4px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '9px', color: 'var(--text-dim)' }}>MAE</div>
              <div className="mono" style={{ fontSize: '13px', fontWeight: 700, color: '#10b981' }}>
                {comparison.statistics.mae} {unit}
              </div>
            </div>
          </div>
        ) : (
          <div style={{ padding: '8px', textAlign: 'center', background: 'rgba(239, 68, 68, 0.1)', color: '#fca5a5', fontSize: '10px', borderRadius: '4px' }}>
            INSUFFICIENT PAIRED DATA (Minimum 3 paired levels required)
          </div>
        )}
      </div>

      {/* Provenance Banner */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 8px', background: 'rgba(2, 132, 199, 0.1)', border: '1px solid rgba(56, 189, 248, 0.2)', borderRadius: '4px', fontSize: '9px', color: 'var(--text-dim)' }}>
        <ShieldCheck size={12} color="#06b6d4" />
        <span>SIMULATED DEMONSTRATION COMPARISON | Not operational scientific validation.</span>
      </div>
    </div>
  );
};

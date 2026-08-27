import React from 'react';
import { DepthLevel } from '../types/contracts';
import { ArrowDown } from 'lucide-react';

interface DepthControlProps {
  depths: DepthLevel[];
  selectedIndex: number;
  onSelectIndex: (idx: number) => void;
}

export const DepthControl: React.FC<DepthControlProps> = ({
  depths,
  selectedIndex,
  onSelectIndex
}) => {
  const activeDepth = depths[selectedIndex] || depths[0];

  const getZoneColor = (zone: DepthLevel['zone']) => {
    switch (zone) {
      case 'EPIPELAGIC': return '#38bdf8'; // Sunlit blue
      case 'MESOPELAGIC': return '#818cf8'; // Twilight indigo
      case 'BATHYPELAGIC': return '#c084fc'; // Midnight violet
      case 'ABYSSOPELAGIC': return '#94a3b8'; // Abyssal slate
    }
  };

  return (
    <section aria-label="Vertical Depth Controls" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '6px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ArrowDown size={14} color="#06b6d4" />
          <h2 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>
            Vertical Depth Level
          </h2>
        </div>
        <span className="mono" style={{ fontSize: '11px', color: '#06b6d4', fontWeight: 700 }}>
          {activeDepth ? `${activeDepth.depthMeters} m` : '0 m'}
        </span>
      </div>

      {/* Depth Slider & Quick Strata Selector */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '10px', color: 'var(--text-dim)' }}>0m</span>
          <input
            type="range"
            min={0}
            max={Math.max(0, depths.length - 1)}
            step={1}
            value={selectedIndex}
            onChange={(e) => onSelectIndex(Number(e.target.value))}
            aria-label="Depth level slider"
            style={{
              flex: 1,
              accentColor: 'var(--color-cyan)',
              cursor: 'pointer'
            }}
          />
          <span style={{ fontSize: '10px', color: 'var(--text-dim)' }}>2000m</span>
        </div>

        {/* Depth level buttons list */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '4px' }}>
          {depths.map((d, idx) => {
            const isSelected = selectedIndex === idx;
            return (
              <button
                key={d.id}
                onClick={() => onSelectIndex(idx)}
                aria-pressed={isSelected}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '5px 8px',
                  borderRadius: '4px',
                  border: isSelected ? '1px solid #06b6d4' : '1px solid var(--border-subtle)',
                  background: isSelected ? 'rgba(6, 182, 212, 0.2)' : 'rgba(255, 255, 255, 0.02)',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                  fontSize: '11px',
                  transition: 'all 0.12s ease'
                }}
              >
                <span className="mono" style={{ fontWeight: isSelected ? 700 : 500 }}>
                  {d.depthMeters === 0 ? 'Surface' : `${d.depthMeters}m`}
                </span>
                <span style={{
                  fontSize: '8px',
                  padding: '1px 4px',
                  borderRadius: '3px',
                  background: `${getZoneColor(d.zone)}22`,
                  color: getZoneColor(d.zone),
                  fontWeight: 700
                }}>
                  {d.zone.slice(0, 4)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

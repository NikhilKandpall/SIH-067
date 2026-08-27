import React from 'react';
import { TimeStep } from '../types/contracts';
import { Calendar } from 'lucide-react';

interface TimelineOverlayProps {
  times: TimeStep[];
  selectedIndex: number;
  onSelectIndex: (idx: number) => void;
}

export const TimelineOverlay: React.FC<TimelineOverlayProps> = ({
  times,
  selectedIndex,
  onSelectIndex
}) => {
  return (
    <div
      aria-label="Simulation Time Horizon Overlay"
      className="glass-panel"
      style={{
        padding: '6px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-muted)' }}>
        <Calendar size={13} color="#38bdf8" />
        <span style={{ fontWeight: 600 }}>TIME STEPS:</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        {times.map((t, idx) => {
          const isSelected = selectedIndex === idx;
          const label = t.label.split(' ')[0].slice(5); // e.g. '08-20'
          return (
            <button
              key={t.isoString}
              onClick={() => onSelectIndex(idx)}
              style={{
                padding: '4px 8px',
                borderRadius: '4px',
                border: isSelected ? '1px solid #0284c7' : '1px solid var(--border-subtle)',
                background: isSelected ? 'rgba(2, 132, 199, 0.3)' : 'rgba(255,255,255,0.02)',
                color: isSelected ? '#38bdf8' : 'var(--text-dim)',
                cursor: 'pointer',
                fontSize: '10px',
                fontWeight: isSelected ? 700 : 500
              }}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

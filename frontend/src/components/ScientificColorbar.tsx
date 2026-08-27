import React from 'react';
import { VariableKey } from '../types/contracts';
import { VARIABLE_REGISTRY } from '../types/variables';

interface ScientificColorbarProps {
  variable: VariableKey;
  minObserved?: number;
  maxObserved?: number;
  probedValue?: number | null;
}

export const ScientificColorbar: React.FC<ScientificColorbarProps> = ({
  variable,
  minObserved,
  maxObserved,
  probedValue
}) => {
  const meta = VARIABLE_REGISTRY[variable];
  if (!meta) return null;

  const minVal = minObserved !== undefined ? minObserved : meta.minVal;
  const maxVal = maxObserved !== undefined ? maxObserved : meta.maxVal;

  const getGradient = (palette: string) => {
    switch (palette) {
      case 'thermal':
        // Cool blue to warm red thermal
        return 'linear-gradient(to right, #1e3a8a, #0284c7, #10b981, #facc15, #f97316, #dc2626)';
      case 'haline':
        // Freshwater cyan to saline purple
        return 'linear-gradient(to right, #06b6d4, #3b82f6, #6366f1, #a855f7, #ec4899)';
      case 'diverging_velocity':
        // Westward blue, 0 neutral, Eastward amber
        return 'linear-gradient(to right, #2563eb, #93c5fd, #f8fafc, #fed7aa, #ea580c)';
      case 'algae_chlorophyll':
        return 'linear-gradient(to right, #022c22, #047857, #34d399, #a7f3d0)';
      case 'oxygen_gradient':
        return 'linear-gradient(to right, #7f1d1d, #b45309, #059669, #0284c7)';
      default:
        return 'linear-gradient(to right, #0284c7, #38bdf8)';
    }
  };

  // Compute probed marker position percentage
  let markerPercent: number | null = null;
  if (probedValue !== null && probedValue !== undefined && maxVal > minVal) {
    markerPercent = Math.min(100, Math.max(0, ((probedValue - minVal) / (maxVal - minVal)) * 100));
  }

  return (
    <div
      aria-label="Scientific colormap legend"
      className="glass-panel"
      style={{
        padding: '8px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        minWidth: '280px',
        maxWidth: '380px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px' }}>
        <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>
          {meta.name}
        </span>
        <span className="mono" style={{ color: '#38bdf8', fontWeight: 600 }}>
          {meta.units}
        </span>
      </div>

      {/* Gradient Bar Container with probed value marker */}
      <div style={{ position: 'relative', width: '100%', height: '12px', borderRadius: '3px', overflow: 'hidden' }}>
        <div style={{
          width: '100%',
          height: '100%',
          background: getGradient(meta.colorPalette)
        }} />
        {markerPercent !== null && (
          <div style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${markerPercent}%`,
            width: '2px',
            background: '#ffffff',
            boxShadow: '0 0 4px #000000',
            zIndex: 2
          }} />
        )}
      </div>

      {/* Axis Scale Range Readout */}
      <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: 'var(--text-dim)' }}>
        <span>{minVal.toFixed(1)}</span>
        <span>{((minVal + maxVal) / 2).toFixed(1)}</span>
        <span>{maxVal.toFixed(1)} {meta.units}</span>
      </div>
    </div>
  );
};

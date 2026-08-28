import React, { useState } from 'react';
import { VariableKey } from '../types/contracts';
import { VARIABLE_REGISTRY } from '../types/variables';
import { Palette, RefreshCw } from 'lucide-react';

interface ScientificColorbarProps {
  variable: VariableKey;
  minObserved?: number;
  maxObserved?: number;
  probedValue?: number | null;
  activePalette?: string;
  isReversed?: boolean;
  onPaletteChange?: (palette: string, reverse: boolean) => void;
}

export const ScientificColorbar: React.FC<ScientificColorbarProps> = ({
  variable,
  minObserved,
  maxObserved,
  probedValue,
  activePalette = 'Thermal',
  isReversed = false,
  onPaletteChange
}) => {
  const [selectedPalette, setSelectedPalette] = useState<string>(activePalette);
  const [reversed, setReversed] = useState<boolean>(isReversed);

  const meta = VARIABLE_REGISTRY[variable];
  if (!meta) return null;

  const minVal = minObserved !== undefined ? minObserved : meta.minVal;
  const maxVal = maxObserved !== undefined ? maxObserved : meta.maxVal;

  const getGradient = (palette: string, rev: boolean) => {
    let colors: string[];
    switch (palette) {
      case 'Viridis':
        colors = ['#440154', '#3b528b', '#21918c', '#5ec962', '#fde725'];
        break;
      case 'Coolwarm':
        colors = ['#3b4cc0', '#8cbdff', '#f2f2f2', '#f7a789', '#b40426'];
        break;
      case 'Spectral':
        colors = ['#2b83ba', '#abdda4', '#ffffbf', '#fdae61', '#d7191c'];
        break;
      case 'Thermal':
      default:
        colors = ['#03071e', '#370617', '#6a040f', '#d00000', '#f48c06', '#faa307', '#ffba08'];
        break;
    }
    if (rev) colors = [...colors].reverse();
    return `linear-gradient(to right, ${colors.join(', ')})`;
  };

  const handlePaletteSelect = (palette: string) => {
    setSelectedPalette(palette);
    onPaletteChange?.(palette, reversed);
  };

  const handleToggleReverse = () => {
    const nextRev = !reversed;
    setReversed(nextRev);
    onPaletteChange?.(selectedPalette, nextRev);
  };

  // Compute probed marker position percentage
  let markerPercent: number | null = null;
  if (probedValue !== null && probedValue !== undefined && maxVal > minVal) {
    const rawT = (probedValue - minVal) / (maxVal - minVal);
    const clampedT = Math.min(100, Math.max(0, rawT * 100));
    markerPercent = reversed ? 100 - clampedT : clampedT;
  }

  return (
    <div
      aria-label="Scientific colormap legend"
      className="glass-panel"
      style={{
        padding: '8px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        minWidth: '300px',
        maxWidth: '400px'
      }}
    >
      {/* Header & Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Palette size={12} color="#38bdf8" />
          <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>
            {meta.name}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {/* Palette selector */}
          <select
            value={selectedPalette}
            onChange={(e) => handlePaletteSelect(e.target.value)}
            style={{
              background: 'rgba(0,0,0,0.4)',
              border: '1px solid var(--border-subtle)',
              color: '#38bdf8',
              borderRadius: '3px',
              padding: '1px 4px',
              fontSize: '10px',
              cursor: 'pointer'
            }}
          >
            <option value="Thermal">Thermal</option>
            <option value="Viridis">Viridis</option>
            <option value="Coolwarm">Coolwarm</option>
            <option value="Spectral">Spectral</option>
          </select>

          {/* Reverse button */}
          <button
            onClick={handleToggleReverse}
            title="Reverse Colormap Scale"
            style={{
              background: reversed ? 'rgba(56, 189, 248, 0.2)' : 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border-subtle)',
              color: reversed ? '#38bdf8' : 'var(--text-dim)',
              borderRadius: '3px',
              padding: '2px 4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <RefreshCw size={10} />
          </button>

          <span className="mono" style={{ color: '#38bdf8', fontWeight: 600 }}>
            {meta.units}
          </span>
        </div>
      </div>

      {/* Gradient Bar Container with probed value marker */}
      <div style={{ position: 'relative', width: '100%', height: '12px', borderRadius: '3px', overflow: 'hidden' }}>
        <div style={{
          width: '100%',
          height: '100%',
          background: getGradient(selectedPalette, reversed)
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
        <span>{reversed ? maxVal.toFixed(1) : minVal.toFixed(1)}</span>
        <span>{((minVal + maxVal) / 2).toFixed(1)}</span>
        <span>{reversed ? minVal.toFixed(1) : maxVal.toFixed(1)} {meta.units}</span>
      </div>
    </div>
  );
};

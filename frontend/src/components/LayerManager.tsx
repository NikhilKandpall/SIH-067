import React from 'react';
import { LayerConfig } from '../types/contracts';
import { Layers, Eye, EyeOff } from 'lucide-react';

interface LayerManagerProps {
  layers: Record<string, LayerConfig>;
  onToggleLayer: (layerId: string) => void;
  onChangeOpacity: (layerId: string, opacity: number) => void;
}

export const LayerManager: React.FC<LayerManagerProps> = ({
  layers,
  onToggleLayer,
  onChangeOpacity
}) => {
  return (
    <section aria-label="Visual Layer Manager" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '6px' }}>
        <Layers size={14} color="#38bdf8" />
        <h2 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>
          Visual Layers
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {Object.values(layers).map((layer) => (
          <div
            key={layer.id}
            style={{
              padding: '6px 10px',
              borderRadius: '6px',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, color: layer.visible ? 'var(--text-main)' : 'var(--text-dim)' }}>
                {layer.label}
              </span>
              <button
                onClick={() => onToggleLayer(layer.id)}
                title={layer.visible ? `Hide ${layer.label}` : `Show ${layer.label}`}
                aria-label={`Toggle visibility for ${layer.label}`}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: layer.visible ? '#38bdf8' : 'var(--text-dim)',
                  cursor: 'pointer',
                  padding: '2px',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                {layer.visible ? <Eye size={14} /> : <EyeOff size={14} />}
              </button>
            </div>

            {layer.visible && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '9px', color: 'var(--text-dim)' }}>OPACITY</span>
                <input
                  type="range"
                  min={0.1}
                  max={1.0}
                  step={0.05}
                  value={layer.opacity}
                  onChange={(e) => onChangeOpacity(layer.id, Number(e.target.value))}
                  aria-label={`${layer.label} opacity`}
                  style={{
                    flex: 1,
                    accentColor: '#38bdf8',
                    cursor: 'pointer'
                  }}
                />
                <span className="mono" style={{ fontSize: '9px', color: 'var(--text-muted)' }}>
                  {Math.round(layer.opacity * 100)}%
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

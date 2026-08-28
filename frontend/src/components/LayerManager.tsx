import React from 'react';
import { LayerConfig, VariableKey } from '../types/contracts';
import { Layers, Eye, EyeOff, Info, Thermometer, Wind, Droplet, Leaf, Radio, Mountain, Map, Shield } from 'lucide-react';

interface LayerManagerProps {
  layers: Record<string, LayerConfig>;
  activeVariable: VariableKey;
  onToggleLayer: (layerId: string) => void;
  onChangeOpacity: (layerId: string, opacity: number) => void;
  onSelectVariable?: (variable: VariableKey) => void;
  onOpenProvenance: (layerId?: string) => void;
}

export const LayerManager: React.FC<LayerManagerProps> = ({
  layers,
  activeVariable,
  onToggleLayer,
  onChangeOpacity,
  onSelectVariable,
  onOpenProvenance
}) => {
  const getLayerIcon = (layer: LayerConfig) => {
    switch (layer.id) {
      case 'temperature': return <Thermometer size={13} color="#f97316" />;
      case 'currents': return <Wind size={13} color="#38bdf8" />;
      case 'salinity': return <Droplet size={13} color="#818cf8" />;
      case 'chlorophyll': return <Leaf size={13} color="#34d399" />;
      case 'argoFloats': return <Radio size={13} color="#f59e0b" />;
      case 'bathymetryMesh': return <Mountain size={13} color="#06b6d4" />;
      case 'coastline': return <Map size={13} color="#a3e635" />;
      case 'eezBoundary': return <Shield size={13} color="#ec4899" />;
      default: return <Layers size={13} color="#38bdf8" />;
    }
  };

  const getLayerPaletteGradient = (layer: LayerConfig) => {
    switch (layer.legendPalette) {
      case 'Thermal': return 'linear-gradient(to right, #001233, #00509d, #fdc500, #d00000)';
      case 'Viridis': return 'linear-gradient(to right, #440154, #21908d, #fde725)';
      case 'Coolwarm': return 'linear-gradient(to right, #3b82f6, #f8fafc, #ef4444)';
      case 'Spectral': return 'linear-gradient(to right, #2b83ba, #ffffbf, #d7191c)';
      default:
        if (layer.id === 'bathymetryMesh') return 'linear-gradient(to right, #0c4a6e, #0284c7, #38bdf8)';
        if (layer.id === 'argoFloats') return 'linear-gradient(to right, #f97316, #06b6d4)';
        return 'linear-gradient(to right, #38bdf8, #818cf8)';
    }
  };

  return (
    <section aria-label="Visual Layer Manager" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '6px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Layers size={14} color="#38bdf8" />
          <h2 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>
            Scientific Layers
          </h2>
        </div>
        <button
          onClick={() => onOpenProvenance()}
          title="Open scientific data lineage and provenance panel"
          style={{
            background: 'rgba(56, 189, 248, 0.1)',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            color: '#38bdf8',
            borderRadius: '4px',
            padding: '2px 6px',
            fontSize: '9px',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <Info size={11} />
          PROVENANCE
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {Object.values(layers).map((layer) => {
          const isVariableLayer = !!layer.variableKey;
          const isActiveVar = isVariableLayer && layer.variableKey === activeVariable;

          return (
            <div
              key={layer.id}
              style={{
                padding: '6px 8px',
                borderRadius: '6px',
                background: isActiveVar ? 'rgba(56, 189, 248, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                border: isActiveVar ? '1px solid rgba(56, 189, 248, 0.3)' : '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: '5px'
              }}
            >
              {/* Top Row: Icon + Label + Quick Action + Visibility Toggle */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                  {getLayerIcon(layer)}
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: layer.visible ? 'var(--text-main)' : 'var(--text-dim)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {layer.label}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {/* Switch to variable if applicable */}
                  {isVariableLayer && onSelectVariable && layer.variableKey && (
                    <button
                      onClick={() => onSelectVariable(layer.variableKey!)}
                      title={`Select ${layer.label} as primary field`}
                      style={{
                        background: isActiveVar ? 'rgba(56, 189, 248, 0.2)' : 'transparent',
                        border: isActiveVar ? '1px solid #38bdf8' : '1px solid transparent',
                        color: isActiveVar ? '#38bdf8' : 'var(--text-dim)',
                        borderRadius: '3px',
                        padding: '1px 4px',
                        fontSize: '8px',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      {isActiveVar ? 'ACTIVE' : 'SELECT'}
                    </button>
                  )}

                  {/* Provenance info button */}
                  <button
                    onClick={() => onOpenProvenance(layer.id)}
                    title={`Inspect ${layer.label} metadata & provenance`}
                    aria-label={`Inspect ${layer.label} provenance`}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-dim)',
                      cursor: 'pointer',
                      padding: '2px',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    <Info size={12} />
                  </button>

                  {/* Toggle Visibility */}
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
                    {layer.visible ? <Eye size={13} /> : <EyeOff size={13} />}
                  </button>
                </div>
              </div>

              {/* Bottom Row: Mini Legend + Opacity Slider when visible */}
              {layer.visible && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingLeft: '2px' }}>
                  {/* Mini-Legend preview bar */}
                  <div
                    title={`Color legend for ${layer.label}`}
                    style={{
                      width: '36px',
                      height: '6px',
                      borderRadius: '3px',
                      background: getLayerPaletteGradient(layer),
                      border: '1px solid rgba(255,255,255,0.1)',
                      flexShrink: 0
                    }}
                  />

                  {/* Opacity Slider */}
                  <span style={{ fontSize: '8.5px', color: 'var(--text-dim)' }}>OPACITY</span>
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
                      cursor: 'pointer',
                      height: '4px'
                    }}
                  />
                  <span className="mono" style={{ fontSize: '8.5px', color: 'var(--text-muted)', minWidth: '24px', textAlign: 'right' }}>
                    {Math.round(layer.opacity * 100)}%
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default LayerManager;

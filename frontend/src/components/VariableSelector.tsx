import React from 'react';
import { VariableKey, VariableMetadata } from '../types/contracts';
import { VARIABLE_REGISTRY } from '../types/variables';
import { Database, Flame, Droplets, Wind, Leaf, Activity } from 'lucide-react';

interface VariableSelectorProps {
  selectedVariable: VariableKey;
  onSelect: (key: VariableKey) => void;
}

export const VariableSelector: React.FC<VariableSelectorProps> = ({
  selectedVariable,
  onSelect
}) => {
  const getIcon = (key: VariableKey) => {
    switch (key) {
      case 'temperature': return <Flame size={14} color="#f97316" />;
      case 'salinity': return <Droplets size={14} color="#06b6d4" />;
      case 'current_u':
      case 'current_v': return <Wind size={14} color="#38bdf8" />;
      case 'chlorophyll': return <Leaf size={14} color="#10b981" />;
      case 'oxygen': return <Activity size={14} color="#a855f7" />;
      default: return <Database size={14} />;
    }
  };

  return (
    <section aria-label="Scientific Variable Selector" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '6px' }}>
        <Database size={14} color="#38bdf8" />
        <h2 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>
          Ocean Variables
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {(Object.values(VARIABLE_REGISTRY) as VariableMetadata[]).map((v) => {
          const isSelected = selectedVariable === v.id;
          return (
            <button
              key={v.id}
              onClick={() => v.isAvailable && onSelect(v.id)}
              disabled={!v.isAvailable}
              aria-pressed={isSelected}
              style={{
                display: 'flex',
                flexDirection: 'column',
                textAlign: 'left',
                padding: '8px 10px',
                borderRadius: '6px',
                cursor: v.isAvailable ? 'pointer' : 'not-allowed',
                background: isSelected ? 'rgba(2, 132, 199, 0.28)' : 'rgba(255, 255, 255, 0.02)',
                border: isSelected ? '1px solid var(--color-cyan)' : '1px solid var(--border-subtle)',
                opacity: v.isAvailable ? 1 : 0.45,
                color: 'var(--text-main)',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {getIcon(v.id)}
                  <span style={{ fontSize: '12px', fontWeight: isSelected ? 700 : 500 }}>{v.name}</span>
                </div>
                <span className="mono" style={{ fontSize: '11px', color: isSelected ? '#38bdf8' : 'var(--text-dim)', fontWeight: 700 }}>
                  [{v.units}]
                </span>
              </div>
              <p style={{ fontSize: '10px', color: 'var(--text-muted)', margin: '4px 0 0 0', lineHeight: 1.3 }}>
                {v.description}
              </p>
              {!v.isAvailable && (
                <div style={{ fontSize: '9px', color: 'var(--color-amber)', fontStyle: 'italic', marginTop: '3px' }}>
                  * Sensor integration pending
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

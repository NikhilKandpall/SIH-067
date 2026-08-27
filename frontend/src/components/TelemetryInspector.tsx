import React from 'react';
import { VariableKey, Observation, Profile } from '../types/contracts';
import { VARIABLE_REGISTRY } from '../types/variables';
import { ProfileChart } from './ProfileChart';
import { Compass, Radio, MapPin, CheckCircle2, AlertTriangle, Activity, GitCompare } from 'lucide-react';

interface TelemetryInspectorProps {
  selectedLocation: {
    lat: number;
    lon: number;
    depthMeters: number;
    value: number | null;
    variable: VariableKey;
    units: string;
    timestamp: string;
    quality: 'GOOD' | 'LAND' | 'MISSING';
  } | null;
  datasetId: string;
  datasetName: string;
  observations: Observation[];
  selectedFloatId: string | null;
  activeProfile: Profile | null;
  onSelectFloat: (id: string) => void;
  onProbeCoordinate: (lat: number, lon: number) => void;
  onTriggerComparison?: () => void;
}

export const TelemetryInspector: React.FC<TelemetryInspectorProps> = ({
  selectedLocation,
  datasetId,
  datasetName,
  observations,
  selectedFloatId,
  activeProfile,
  onSelectFloat,
  onProbeCoordinate,
  onTriggerComparison
}) => {
  const currentVarMeta = selectedLocation ? VARIABLE_REGISTRY[selectedLocation.variable] : null;

  return (
    <aside
      aria-label="Scientific Telemetry & Point Inspector"
      className="glass-panel"
      style={{
        padding: '14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        overflowY: 'auto',
        height: '100%'
      }}
    >
      {/* Panel Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '6px' }}>
        <Compass size={14} color="#38bdf8" />
        <h2 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>
          Telemetry & Point Inspector
        </h2>
      </div>

      {/* Active Probe Telemetry Card */}
      {selectedLocation ? (
        <div style={{
          padding: '12px',
          background: 'rgba(2, 132, 199, 0.1)',
          border: '1px solid rgba(56, 189, 248, 0.25)',
          borderRadius: '8px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={13} color="#06b6d4" />
              <span style={{ fontSize: '11px', fontWeight: 700 }}>COORDINATE PROBE</span>
            </div>
            <span className="badge-demo" style={{ fontSize: '9px', padding: '1px 5px' }}>
              SIMULATED
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '11px' }}>
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '6px', borderRadius: '4px' }}>
              <div style={{ color: 'var(--text-dim)', fontSize: '9px' }}>LATITUDE</div>
              <div className="mono" style={{ fontWeight: 700, color: '#38bdf8' }}>
                {selectedLocation.lat >= 0 ? `${selectedLocation.lat.toFixed(2)}° N` : `${Math.abs(selectedLocation.lat).toFixed(2)}° S`}
              </div>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '6px', borderRadius: '4px' }}>
              <div style={{ color: 'var(--text-dim)', fontSize: '9px' }}>LONGITUDE</div>
              <div className="mono" style={{ fontWeight: 700, color: '#38bdf8' }}>
                {`${selectedLocation.lon.toFixed(2)}° E`}
              </div>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '6px', borderRadius: '4px' }}>
              <div style={{ color: 'var(--text-dim)', fontSize: '9px' }}>DEPTH STRATUM</div>
              <div className="mono" style={{ fontWeight: 700 }}>
                {selectedLocation.depthMeters} m
              </div>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '6px', borderRadius: '4px' }}>
              <div style={{ color: 'var(--text-dim)', fontSize: '9px' }}>QUALITY FLAG</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                {selectedLocation.quality === 'GOOD' ? (
                  <CheckCircle2 size={11} color="#10b981" />
                ) : (
                  <AlertTriangle size={11} color="#f59e0b" />
                )}
                <span className="mono" style={{
                  fontWeight: 700,
                  color: selectedLocation.quality === 'GOOD' ? '#34d399' : '#fbbf24'
                }}>
                  {selectedLocation.quality}
                </span>
              </div>
            </div>
          </div>

          {/* Value Readout */}
          <div style={{
            marginTop: '4px',
            padding: '8px 10px',
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '6px',
            border: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline'
          }}>
            <div>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                {currentVarMeta?.name || selectedLocation.variable}
              </div>
              <div style={{ fontSize: '9px', color: 'var(--text-dim)' }}>
                {selectedLocation.timestamp}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              {selectedLocation.value !== null ? (
                <span className="mono" style={{ fontSize: '18px', fontWeight: 700, color: '#38bdf8' }}>
                  {selectedLocation.value} <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>{selectedLocation.units}</span>
                </span>
              ) : (
                <span className="mono" style={{ fontSize: '13px', color: '#f43f5e', fontWeight: 600 }}>
                  LAND / MASKED
                </span>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div style={{
          padding: '16px',
          textAlign: 'center',
          borderRadius: '8px',
          background: 'rgba(255,255,255,0.02)',
          border: '1px dashed var(--border-subtle)',
          color: 'var(--text-muted)',
          fontSize: '11px'
        }}>
          <MapPin size={20} color="var(--text-dim)" style={{ margin: '0 auto 6px auto', display: 'block' }} />
          Click anywhere in the ocean viewport to inspect localized physical coordinates and values.
        </div>
      )}

      {/* Dataset Provenance Metadata Card */}
      <div style={{
        padding: '10px 12px',
        borderRadius: '6px',
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        fontSize: '11px'
      }}>
        <div style={{ color: 'var(--text-dim)', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          DATASET PROVENANCE
        </div>
        <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{datasetName}</div>
        <div className="mono" style={{ fontSize: '10px', color: 'var(--text-dim)' }}>ID: {datasetId}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2px', borderTop: '1px solid var(--border-subtle)', paddingTop: '4px' }}>
          <span style={{ color: 'var(--text-dim)', fontSize: '10px' }}>GRID RESOLUTION:</span>
          <span className="mono" style={{ fontSize: '10px' }}>1.0° × 1.0° (Geographic)</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-dim)', fontSize: '10px' }}>SPATIAL DOMAIN:</span>
          <span className="mono" style={{ fontSize: '10px' }}>15°S-25°N, 45°E-100°E</span>
        </div>
      </div>

      {/* In-Situ Platforms / Argo Floats Selector */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '4px' }}>
          <Radio size={13} color="#06b6d4" />
          <h3 style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>
            In-Situ Argo Floats & Buoys
          </h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '180px', overflowY: 'auto' }}>
          {observations.map((obs) => {
            const isSelected = selectedFloatId === obs.id;
            return (
              <button
                key={obs.id}
                onClick={() => {
                  onSelectFloat(obs.id);
                  onProbeCoordinate(obs.lat, obs.lon);
                }}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '6px 8px',
                  borderRadius: '4px',
                  border: isSelected ? '1px solid #06b6d4' : '1px solid var(--border-subtle)',
                  background: isSelected ? 'rgba(6, 182, 212, 0.18)' : 'rgba(255,255,255,0.02)',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                  fontSize: '11px',
                  textAlign: 'left'
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '11px' }}>{obs.id}</div>
                  <div className="mono" style={{ fontSize: '9px', color: 'var(--text-dim)' }}>
                    {obs.lat}°N, {obs.lon}°E | {obs.platform}
                  </div>
                </div>
                <div className="mono" style={{ fontSize: '11px', fontWeight: 700, color: '#38bdf8' }}>
                  {obs.measurements.temperature ? `${obs.measurements.temperature}°C` : ''}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Vertical Profile Stratification Charts */}
      {activeProfile && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '4px' }}>
            <Activity size={13} color="#38bdf8" />
            <h3 style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>
              Vertical Profile Stratification
            </h3>
          </div>

          <ProfileChart
            title="Depth vs Temperature"
            variableKey="temperature"
            unit="°C"
            color="#f97316"
            levels={activeProfile.levels}
          />

          <ProfileChart
            title="Depth vs Salinity"
            variableKey="salinity"
            unit="PSU"
            color="#06b6d4"
            levels={activeProfile.levels}
          />

          {onTriggerComparison && (
            <button
              onClick={onTriggerComparison}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                padding: '8px 12px',
                borderRadius: '6px',
                background: 'rgba(56, 189, 248, 0.15)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
                color: '#38bdf8',
                cursor: 'pointer',
                fontSize: '11px',
                fontWeight: 700,
                marginTop: '4px',
                transition: 'all 0.15s ease'
              }}
            >
              <GitCompare size={14} />
              COMPARE MODEL VS OBSERVATION
            </button>
          )}
        </div>
      )}
    </aside>
  );
};

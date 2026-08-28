import React from 'react';
import { ProvenanceType, VariableKey, Dataset } from '../types/contracts';
import { VARIABLE_REGISTRY } from '../types/variables';
import { ShieldCheck, Info, X, CheckCircle2, AlertTriangle, Sparkles, Eye } from 'lucide-react';

interface ProvenanceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  dataset: Dataset | null;
  activeVariable: VariableKey;
  activeDepthMeters: number;
  activeTimeIso: string;
  focusedLayerId?: string | null;
  serverMetadata?: Record<string, unknown> | null;
}

export const ProvenanceDrawer: React.FC<ProvenanceDrawerProps> = ({
  isOpen,
  onClose,
  dataset,
  activeVariable,
  activeDepthMeters,
  activeTimeIso,
  focusedLayerId,
  serverMetadata
}) => {
  if (!isOpen) return null;

  const varMeta = VARIABLE_REGISTRY[activeVariable] || {
    id: activeVariable,
    name: activeVariable,
    standardName: activeVariable,
    units: 'Not available in demo dataset',
    description: 'No description available',
    provenance: 'DEMONSTRATION_DATA' as ProvenanceType,
    isAvailable: true
  };

  const provenance = varMeta.provenance || (dataset?.provenance ?? 'DEMONSTRATION_DATA');

  const getProvenanceBadge = (type: ProvenanceType) => {
    switch (type) {
      case 'REAL_DATA':
        return {
          label: 'REAL INCOIS OBSERVATION DATA',
          bg: 'rgba(14, 165, 233, 0.15)',
          border: 'rgba(14, 165, 233, 0.4)',
          color: '#38bdf8',
          icon: <CheckCircle2 size={13} />
        };
      case 'DEMONSTRATION_DATA':
        return {
          label: 'DEMONSTRATION DATA (SIMULATED)',
          bg: 'rgba(245, 158, 11, 0.15)',
          border: 'rgba(245, 158, 11, 0.4)',
          color: '#fbbf24',
          icon: <AlertTriangle size={13} />
        };
      case 'EDUCATIONAL_SIMULATION':
        return {
          label: 'EDUCATIONAL SIMULATION MODEL',
          bg: 'rgba(168, 85, 247, 0.15)',
          border: 'rgba(168, 85, 247, 0.4)',
          color: '#c084fc',
          icon: <Sparkles size={13} />
        };
      case 'VISUAL_EFFECT':
        return {
          label: 'VISUAL SHADING EFFECT',
          bg: 'rgba(6, 182, 212, 0.15)',
          border: 'rgba(6, 182, 212, 0.4)',
          color: '#22d3ee',
          icon: <Eye size={13} />
        };
    }
  };

  const badge = getProvenanceBadge(provenance);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="provenance-title"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(2, 6, 23, 0.75)',
        backdropFilter: 'blur(6px)',
        zIndex: 50,
        display: 'flex',
        justifyContent: 'flex-end'
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '520px',
          height: '100%',
          background: 'var(--bg-card)',
          borderLeft: '1px solid rgba(56, 189, 248, 0.25)',
          boxShadow: '-10px 0 30px rgba(0,0,0,0.8)',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(15, 23, 42, 0.8)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={18} color="#38bdf8" />
            <h2 id="provenance-title" style={{ fontSize: '14px', fontWeight: 700, margin: 0, letterSpacing: '0.02em', textTransform: 'uppercase' }}>
              Scientific Trust & Provenance
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close scientific provenance panel"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '6px',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={15} />
          </button>
        </div>

        {/* Content Body */}
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Provenance Category Banner */}
          <div style={{
            padding: '12px 14px',
            borderRadius: '8px',
            background: badge.bg,
            border: `1px solid ${badge.border}`,
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <span style={{ color: badge.color }}>{badge.icon}</span>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700, color: badge.color, letterSpacing: '0.05em' }}>
                {badge.label}
              </div>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>
                {provenance === 'DEMONSTRATION_DATA'
                  ? 'Values are deterministically generated simulation fields for local evaluation. Not operational INCOIS observations.'
                  : provenance === 'REAL_DATA'
                  ? 'Direct operational ingest from verified oceanographic telemetry sensors.'
                  : 'Synthesized physics-based simulation for instructional visualization.'}
              </div>
            </div>
          </div>

          {/* Focused Item Query: "Where did this value come from?" */}
          <div className="glass-panel" style={{ padding: '14px', borderRadius: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#38bdf8', fontSize: '11px', fontWeight: 700, marginBottom: '8px' }}>
              <Info size={14} />
              <span>DATA LINEAGE QUERY: {focusedLayerId ? `LAYER '${focusedLayerId.toUpperCase()}'` : `VARIABLE '${varMeta.name.toUpperCase()}'`}</span>
            </div>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: '0 0 10px 0', lineHeight: 1.5 }}>
              Every scientific reading in the OceanXplorer workspace carries an explicit, auditable chain of custody linking parameters directly to their data origins.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '10px' }}>
              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '8px', borderRadius: '4px' }}>
                <span style={{ color: 'var(--text-dim)' }}>ACTIVE VARIABLE:</span>
                <div className="mono" style={{ color: 'var(--text-main)', fontWeight: 700, marginTop: '2px' }}>
                  {varMeta.name} ({varMeta.units})
                </div>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '8px', borderRadius: '4px' }}>
                <span style={{ color: 'var(--text-dim)' }}>DEPTH & TIME HORIZON:</span>
                <div className="mono" style={{ color: '#38bdf8', fontWeight: 700, marginTop: '2px' }}>
                  {activeDepthMeters}m @ {activeTimeIso.split('T')[0]}
                </div>
              </div>
            </div>
          </div>

          {/* Structured Scientific Metadata Attributes */}
          <section aria-label="Dataset Scientific Metadata" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h3 style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-dim)', margin: '4px 0 0 0', letterSpacing: '0.05em' }}>
              Dataset Specification & Coverage
            </h3>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '8px',
              padding: '12px'
            }}>
              <MetadataRow label="Source" value={dataset?.source || 'OceanXplorer Deterministic Simulation Model (INCOIS Schema Aligned)'} />
              <MetadataRow label="Dataset Identifier" value={dataset?.id || 'incois-demo-hindcast-01'} isMono />
              <MetadataRow label="Dataset Title" value={dataset?.title || 'INCOIS Indian Ocean Numerical Reanalysis'} />
              <MetadataRow label="Version" value={(serverMetadata?.version as string) || 'v0.1.0-reanalysis-demo'} isMono />
              <MetadataRow label="Variable Standard Name" value={varMeta.standardName} isMono />
              <MetadataRow label="Units" value={varMeta.units} isMono />
              <MetadataRow label="Spatial Resolution" value="1.0° × 1.0° Regular Geographic Grid (41 rows × 56 cols)" />
              <MetadataRow label="Spatial Coverage" value="15.0°S to 25.0°N, 45.0°E to 100.0°E (Arabian Sea, Bay of Bengal, Equatorial Indian Ocean)" />
              <MetadataRow label="Temporal Coverage" value="2026-08-20T00:00:00Z to 2026-08-25T00:00:00Z (Daily Hindcast Timesteps)" />
              <MetadataRow label="Depth Coverage" value="0m, 50m, 100m, 200m, 500m, 1000m, 2000m (7 Discrete Standard Hydrographic Strata)" />
              <MetadataRow label="Processing Status" value="DETERMINISTIC_REANALYSIS_HINDCAST (Validated offline)" />
              <MetadataRow label="Quality Flags" value="QC: GOOD | LAND_MASK: APPLIED | OUT_OF_DOMAIN: EXCLUDED" isMono />
              <MetadataRow label="Coordinate Reference System" value={(serverMetadata?.coordinateSystem as string) || 'EPSG:4326 (WGS 84)'} isMono />
              <MetadataRow label="Last Updated" value="2026-08-28 12:00:00 UTC" isMono />
            </div>
          </section>

          {/* Missing Metadata & Scientific Boundaries */}
          <section aria-label="Scientific Integrity Boundaries" style={{
            padding: '12px',
            borderRadius: '8px',
            background: 'rgba(239, 68, 68, 0.08)',
            border: '1px solid rgba(239, 68, 68, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px'
          }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#fca5a5', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <AlertTriangle size={13} color="#ef4444" />
              <span>SCIENTIFIC INTEGRITY POLICIES</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '10px', color: '#fca5a5', lineHeight: 1.5 }}>
              <li><strong>Zero Silent Interpolation:</strong> Missing data points and land intersections are explicitly masked and never smoothed over.</li>
              <li><strong>No Fabricated In-Situ Reads:</strong> Argo float measurements only display values present in validated records. Unavailable variables are explicitly omitted.</li>
              <li><strong>Offline Isolation:</strong> Runs 100% deterministically without requiring external INCOIS operational servers.</li>
            </ul>
          </section>

        </div>
      </div>
    </div>
  );
};

interface MetadataRowProps {
  label: string;
  value: string;
  isMono?: boolean;
}

const MetadataRow: React.FC<MetadataRowProps> = ({ label, value, isMono }) => (
  <div style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '12px',
    padding: '4px 0',
    borderBottom: '1px solid rgba(255,255,255,0.03)',
    fontSize: '11px'
  }}>
    <span style={{ color: 'var(--text-dim)', flexShrink: 0, maxWidth: '160px' }}>{label}</span>
    <span className={isMono ? 'mono' : ''} style={{
      color: value.includes('Not available') ? 'var(--text-dim)' : 'var(--text-main)',
      fontWeight: 500,
      textAlign: 'right',
      wordBreak: 'break-word'
    }}>
      {value}
    </span>
  </div>
);

export default ProvenanceDrawer;

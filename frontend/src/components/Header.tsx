import React from 'react';
import { Activity, ShieldAlert, Waves, RefreshCw } from 'lucide-react';

interface HeaderProps {
  engineStatus: string;
  datasetName: string;
  isLive: boolean;
  isLoading: boolean;
  onRefresh: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  engineStatus,
  datasetName,
  isLive,
  isLoading,
  onRefresh
}) => {
  return (
    <header className="glass-panel" style={{
      margin: '10px 14px 0 14px',
      padding: '10px 18px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 20
    }}>
      {/* Brand & Mission Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: 32,
          height: 32,
          borderRadius: '8px',
          background: 'linear-gradient(135deg, #0284c7 0%, #06b6d4 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px rgba(6, 182, 212, 0.4)'
        }}>
          <Waves size={18} color="#ffffff" />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h1 style={{ fontSize: '16px', fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>OceanXplorer</h1>
            <span style={{ fontSize: '10px', background: 'rgba(2, 132, 199, 0.25)', color: '#38bdf8', padding: '1px 6px', borderRadius: '4px', fontWeight: 600 }}>v0.1.0-MVP</span>
            <span className="mono" style={{ fontSize: '10px', color: 'var(--text-dim)' }}>[{datasetName}]</span>
          </div>
          <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: 0 }}>
            INCOIS Ocean Digital Twin — Indian Ocean Command & Telemetry
          </p>
        </div>
      </div>

      {/* Dataset & System Health Bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span className={isLive ? 'badge-live' : 'badge-demo'}>
          <ShieldAlert size={12} />
          {isLive ? 'INCOIS LIVE TELEMETRY' : 'DEMONSTRATION DATA'}
        </span>

        <div className="glass-panel" style={{ padding: '4px 10px', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Activity size={13} color={engineStatus === 'HEALTHY' ? '#10b981' : '#f59e0b'} />
          <span className="mono" style={{ color: 'var(--text-muted)' }}>DATA ENGINE:</span>
          <span className="mono" style={{ fontWeight: 600, color: engineStatus === 'HEALTHY' ? '#34d399' : '#fbbf24' }}>
            {engineStatus}
          </span>
        </div>

        <button
          onClick={onRefresh}
          disabled={isLoading}
          title="Reload active slice and probe data"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-main)',
            borderRadius: '6px',
            padding: '6px 10px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '11px',
            fontWeight: 500
          }}
        >
          <RefreshCw size={12} className={isLoading ? 'animate-spin' : ''} />
          <span>{isLoading ? 'Syncing...' : 'Sync'}</span>
        </button>
      </div>
    </header>
  );
};

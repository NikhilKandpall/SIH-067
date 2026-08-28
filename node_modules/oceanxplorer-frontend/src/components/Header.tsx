import { Activity, ShieldAlert, Waves, RefreshCw, Search, Share2, Download, Eye, PlayCircle } from 'lucide-react';

interface HeaderProps {
  engineStatus: string;
  datasetName: string;
  isLive: boolean;
  isLoading: boolean;
  onRefresh: () => void;
  onOpenProvenance?: () => void;
  onOpenSearch?: () => void;
  onOpenShare?: () => void;
  onOpenExport?: () => void;
  onOpenAccessibility?: () => void;
  onOpenEmbedDemo?: () => void;
  onOpenDemoTour?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  engineStatus,
  datasetName,
  isLive,
  isLoading,
  onRefresh,
  onOpenProvenance,
  onOpenSearch,
  onOpenShare,
  onOpenExport,
  onOpenAccessibility,
  onOpenEmbedDemo,
  onOpenDemoTour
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

      {/* Action Tools & Dataset Status Bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        
        {/* Search button */}
        {onOpenSearch && (
          <button
            onClick={onOpenSearch}
            title="Search regions, coordinates, floats, variables (Ctrl+K)"
            style={{
              background: 'rgba(56, 189, 248, 0.1)',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              color: '#38bdf8',
              borderRadius: '6px',
              padding: '6px 10px',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Search size={13} />
            <span>Search</span>
          </button>
        )}

        {/* Share button */}
        {onOpenShare && (
          <button
            onClick={onOpenShare}
            title="Share current visualization state URL"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
              borderRadius: '6px',
              padding: '6px 10px',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Share2 size={13} />
            <span>Share</span>
          </button>
        )}

        {/* Export button */}
        {onOpenExport && (
          <button
            onClick={onOpenExport}
            title="Export CSV data tables & screenshot"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
              borderRadius: '6px',
              padding: '6px 10px',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Download size={13} />
            <span>Export</span>
          </button>
        )}

        {/* Accessibility options button */}
        {onOpenAccessibility && (
          <button
            onClick={onOpenAccessibility}
            title="Accessibility, high contrast & 2D fallback options"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
              borderRadius: '6px',
              padding: '6px 10px',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Eye size={13} />
            <span>A11y</span>
          </button>
        )}

        {/* Embedded Viewer Sandbox Demo button (Phase 12) */}
        {onOpenEmbedDemo && (
          <button
            onClick={onOpenEmbedDemo}
            title="Open Embedded OceanViewer Sandbox Demo (Phase 12)"
            style={{
              background: 'rgba(168, 85, 247, 0.12)',
              border: '1px solid rgba(168, 85, 247, 0.35)',
              color: '#c084fc',
              borderRadius: '6px',
              padding: '6px 10px',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <span>Embed Sandbox</span>
          </button>
        )}

        {/* 3-Minute Jury Demo Flow button (Phase 14) */}
        {onOpenDemoTour && (
          <button
            onClick={onOpenDemoTour}
            title="Launch guided 3-minute MVP Jury Demo sequence"
            style={{
              background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.2) 0%, rgba(6, 182, 212, 0.2) 100%)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              color: '#38bdf8',
              borderRadius: '6px',
              padding: '6px 11px',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 0 10px rgba(6, 182, 212, 0.2)'
            }}
          >
            <PlayCircle size={13} color="#38bdf8" />
            <span>Jury Demo (3-min)</span>
          </button>
        )}

        <button
          onClick={onOpenProvenance}
          title="Click to inspect scientific trust & data lineage (Phase 10)"
          className={isLive ? 'badge-live' : 'badge-demo'}
          style={{ border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
        >
          <ShieldAlert size={12} />
          <span>{isLive ? 'INCOIS LIVE TELEMETRY' : 'DEMONSTRATION DATA'}</span>
        </button>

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

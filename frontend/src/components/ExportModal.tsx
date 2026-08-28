import React, { useState } from 'react';
import { Profile, ComparisonResult, ScientificSlice } from '../types/contracts';
import { ExportService } from '../services/exportService';
import { Download, Camera, FileText, Table, Check, X } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeProfile: Profile | null;
  activeComparison: ComparisonResult | null;
  activeSlice: ScientificSlice | null;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  activeProfile,
  activeComparison,
  activeSlice
}) => {
  const [screenshotSuccess, setScreenshotSuccess] = useState(false);
  const [csvSuccess, setCsvSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCaptureScreenshot = () => {
    const ok = ExportService.captureViewportScreenshot();
    if (ok) {
      setScreenshotSuccess(true);
      setTimeout(() => setScreenshotSuccess(false), 3000);
    }
  };

  const handleExportProfileCsv = () => {
    if (!activeProfile) return;
    ExportService.exportProfileToCSV(activeProfile, activeComparison);
    setCsvSuccess('profile');
    setTimeout(() => setCsvSuccess(null), 3000);
  };

  const handleExportSliceCsv = () => {
    if (!activeSlice) return;
    ExportService.exportSliceSummaryToCSV(activeSlice);
    setCsvSuccess('slice');
    setTimeout(() => setCsvSuccess(null), 3000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-title"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(2, 6, 23, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 60,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        animation: 'fadeIn 0.15s ease-out'
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '520px',
          background: 'var(--bg-card)',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          borderRadius: '12px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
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
          background: 'rgba(15, 23, 42, 0.9)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Download size={18} color="#38bdf8" />
            <h2 id="export-title" style={{ fontSize: '14px', fontWeight: 700, margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Export Scientific Data & Visuals
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close export modal"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '6px',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '6px'
            }}
          >
            <X size={15} />
          </button>
        </div>

        {/* Options List */}
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          
          {/* 1. Viewport Screenshot */}
          <div style={{
            padding: '14px',
            borderRadius: '8px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '6px', background: 'rgba(56, 189, 248, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Camera size={16} color="#38bdf8" />
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700 }}>3D Viewport Snapshot (PNG)</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>High-resolution capture of current 3D ocean scene & layers</div>
              </div>
            </div>
            <button
              onClick={handleCaptureScreenshot}
              style={{
                background: screenshotSuccess ? 'rgba(16, 185, 129, 0.2)' : 'rgba(56, 189, 248, 0.15)',
                border: screenshotSuccess ? '1px solid #10b981' : '1px solid rgba(56, 189, 248, 0.4)',
                color: screenshotSuccess ? '#34d399' : '#38bdf8',
                borderRadius: '6px',
                padding: '6px 12px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                flexShrink: 0
              }}
            >
              {screenshotSuccess ? <Check size={13} /> : <Download size={13} />}
              <span>{screenshotSuccess ? 'Saved PNG' : 'Capture'}</span>
            </button>
          </div>

          {/* 2. In-Situ Observation / Comparison Profile CSV */}
          <div style={{
            padding: '14px',
            borderRadius: '8px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '6px', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Table size={16} color="#fbbf24" />
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700 }}>Vertical Profile Data (CSV)</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                  {activeProfile ? `Stratified records for ${activeProfile.platformId}` : 'No float selected (Select an Argo float first)'}
                </div>
              </div>
            </div>
            <button
              onClick={handleExportProfileCsv}
              disabled={!activeProfile}
              style={{
                background: csvSuccess === 'profile' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.15)',
                border: csvSuccess === 'profile' ? '1px solid #10b981' : '1px solid rgba(245, 158, 11, 0.4)',
                color: csvSuccess === 'profile' ? '#34d399' : '#fbbf24',
                borderRadius: '6px',
                padding: '6px 12px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: !activeProfile ? 'not-allowed' : 'pointer',
                opacity: !activeProfile ? 0.5 : 1,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                flexShrink: 0
              }}
            >
              {csvSuccess === 'profile' ? <Check size={13} /> : <Download size={13} />}
              <span>{csvSuccess === 'profile' ? 'Exported' : 'Export CSV'}</span>
            </button>
          </div>

          {/* 3. 2D Spatial Slice Matrix Summary CSV */}
          <div style={{
            padding: '14px',
            borderRadius: '8px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '6px', background: 'rgba(168, 85, 247, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileText size={16} color="#c084fc" />
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700 }}>2D Spatial Grid Summary (CSV)</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                  {activeSlice ? `${activeSlice.variable} at ${activeSlice.depthMeters}m (${activeSlice.resolution.rows}×${activeSlice.resolution.cols})` : 'Active slice'}
                </div>
              </div>
            </div>
            <button
              onClick={handleExportSliceCsv}
              disabled={!activeSlice}
              style={{
                background: csvSuccess === 'slice' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(168, 85, 247, 0.15)',
                border: csvSuccess === 'slice' ? '1px solid #10b981' : '1px solid rgba(168, 85, 247, 0.4)',
                color: csvSuccess === 'slice' ? '#34d399' : '#c084fc',
                borderRadius: '6px',
                padding: '6px 12px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: !activeSlice ? 'not-allowed' : 'pointer',
                opacity: !activeSlice ? 0.5 : 1,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                flexShrink: 0
              }}
            >
              {csvSuccess === 'slice' ? <Check size={13} /> : <Download size={13} />}
              <span>{csvSuccess === 'slice' ? 'Exported' : 'Export CSV'}</span>
            </button>
          </div>

        </div>

        {/* Footer */}
        <div style={{
          padding: '10px 20px',
          background: 'rgba(15, 23, 42, 0.6)',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'flex-end'
        }}>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
              borderRadius: '6px',
              padding: '6px 14px',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;

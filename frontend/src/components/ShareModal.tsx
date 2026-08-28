import React, { useState, useMemo } from 'react';
import { AppState } from '../types/state';
import { UrlStateService } from '../services/urlState';
import { Share2, Copy, Check, X, Link } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: AppState;
  activeDepthMeters: number;
  activeTimeIso: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  state,
  activeDepthMeters,
  activeTimeIso
}) => {
  const [copied, setCopied] = useState(false);

  const shareUrl = useMemo(() => {
    return UrlStateService.serialize(state, activeDepthMeters, activeTimeIso);
  }, [state, activeDepthMeters, activeTimeIso]);

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-title"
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
          maxWidth: '540px',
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
            <Share2 size={18} color="#38bdf8" />
            <h2 id="share-title" style={{ fontSize: '14px', fontWeight: 700, margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Share Visualization State
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close share modal"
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

        {/* Body */}
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
            This permanent URL encodes the exact coordinate, active variable, depth stratum, timestamp, and visible scientific layers. Opening the link will restore this identical scientific workspace state.
          </p>

          {/* URL Display & Copy Box */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(0, 0, 0, 0.4)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '8px',
            padding: '8px 12px'
          }}>
            <Link size={15} color="#38bdf8" style={{ flexShrink: 0 }} />
            <input
              type="text"
              readOnly
              value={shareUrl}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--text-main)',
                fontSize: '11px',
                fontFamily: 'monospace',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}
            />
            <button
              onClick={handleCopy}
              style={{
                background: copied ? 'rgba(16, 185, 129, 0.2)' : 'rgba(56, 189, 248, 0.15)',
                border: copied ? '1px solid #10b981' : '1px solid rgba(56, 189, 248, 0.4)',
                color: copied ? '#34d399' : '#38bdf8',
                borderRadius: '6px',
                padding: '6px 12px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                flexShrink: 0,
                transition: 'all 0.15s ease'
              }}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? 'Copied!' : 'Copy Link'}</span>
            </button>
          </div>

          {/* Encoded State Summary Card */}
          <div className="glass-panel" style={{ padding: '14px', borderRadius: '8px' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-dim)', marginBottom: '8px', textTransform: 'uppercase' }}>
              Encoded State Properties
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', fontSize: '11px' }}>
              <div>
                <span style={{ color: 'var(--text-dim)' }}>COORDINATE: </span>
                <span className="mono" style={{ color: '#38bdf8', fontWeight: 600 }}>
                  {state.probedLocation ? `${state.probedLocation.lat}°N, ${state.probedLocation.lon}°E` : '15°N, 68°E'}
                </span>
              </div>
              <div>
                <span style={{ color: 'var(--text-dim)' }}>FIELD: </span>
                <span className="mono" style={{ color: '#34d399', fontWeight: 600 }}>
                  {state.selectedVariable}
                </span>
              </div>
              <div>
                <span style={{ color: 'var(--text-dim)' }}>DEPTH: </span>
                <span className="mono" style={{ color: '#fbbf24', fontWeight: 600 }}>
                  {activeDepthMeters} m
                </span>
              </div>
              <div>
                <span style={{ color: 'var(--text-dim)' }}>TIMESTEP: </span>
                <span className="mono" style={{ color: '#c084fc', fontWeight: 600 }}>
                  {activeTimeIso.split('T')[0]}
                </span>
              </div>
            </div>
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
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;

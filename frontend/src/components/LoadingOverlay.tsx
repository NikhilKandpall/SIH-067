/**
 * LoadingOverlay — Graceful skeleton loader for the ocean viewport.
 *
 * Rendered while the initial 3D engine mounts and first data slice is loading.
 * Uses animated pulse patterns that match the Indian Ocean basin geography.
 */

import React from 'react';
import { Waves } from 'lucide-react';

interface LoadingOverlayProps {
  message?: string;
  progress?: number;
  isVisible: boolean;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
  message = 'Initializing Ocean Scientific Workspace...',
  progress,
  isVisible
}) => {
  if (!isVisible) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #020810 0%, #0c1a2e 60%, #040e20 100%)',
        zIndex: 40,
        gap: '20px',
        animation: 'fadeIn 0.3s ease-out'
      }}
    >
      {/* Animated logo ring */}
      <div style={{
        position: 'relative',
        width: '72px',
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {/* Outer spinning ring */}
        <div style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: '2px solid transparent',
          borderTopColor: '#0284c7',
          borderRightColor: '#06b6d4',
          animation: 'spin 1.2s linear infinite'
        }} />
        {/* Inner breathing ring */}
        <div style={{
          position: 'absolute',
          inset: '8px',
          borderRadius: '50%',
          border: '1px solid rgba(56, 189, 248, 0.2)',
          animation: 'pulse 2s ease-in-out infinite'
        }} />
        {/* Center icon */}
        <div style={{
          width: 40,
          height: 40,
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #0284c7, #06b6d4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 20px rgba(6, 182, 212, 0.35)'
        }}>
          <Waves size={20} color="#ffffff" />
        </div>
      </div>

      {/* Label */}
      <div style={{ textAlign: 'center', maxWidth: '320px' }}>
        <div style={{
          fontSize: '14px',
          fontWeight: 700,
          color: '#f1f5f9',
          marginBottom: '6px',
          letterSpacing: '-0.01em'
        }}>
          OceanXplorer
        </div>
        <div style={{
          fontSize: '11px',
          color: '#64748b',
          lineHeight: 1.5
        }}>
          {message}
        </div>
      </div>

      {/* Progress bar (only if progress is provided) */}
      {progress !== undefined && (
        <div style={{
          width: '220px',
          height: '3px',
          background: 'rgba(56, 189, 248, 0.15)',
          borderRadius: '2px',
          overflow: 'hidden'
        }}>
          <div style={{
            height: '100%',
            width: `${Math.min(100, Math.max(0, progress))}%`,
            background: 'linear-gradient(90deg, #0284c7, #06b6d4)',
            borderRadius: '2px',
            transition: 'width 0.3s ease'
          }} />
        </div>
      )}

      {/* Shimmer skeleton bars mimicking the control panel */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        width: '220px',
        opacity: 0.35
      }}>
        {[1, 0.75, 0.55, 0.7].map((w, idx) => (
          <div
            key={idx}
            style={{
              height: '10px',
              borderRadius: '4px',
              width: `${w * 100}%`,
              background: 'linear-gradient(90deg, rgba(56, 189, 248, 0.12) 25%, rgba(56, 189, 248, 0.28) 50%, rgba(56, 189, 248, 0.12) 75%)',
              backgroundSize: '200% 100%',
              animation: `shimmer 1.8s ease infinite ${idx * 0.2}s`
            }}
          />
        ))}
      </div>

      {/* WCAG: Status message for screen readers */}
      <span role="status" aria-live="polite" style={{ position: 'absolute', left: '-9999px' }}>
        {message}
      </span>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.05); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default LoadingOverlay;

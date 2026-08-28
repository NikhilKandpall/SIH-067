/**
 * DemoTourOverlay — 3-minute guided jury demo sequence.
 *
 * Walks the jury through the 15-step MVP demonstration automatically
 * with step-by-step narration cards. Each step targets a specific
 * capability demonstrable without external infrastructure.
 *
 * IMPORTANT: This overlay never hides the "DEMO DATA" badge.
 * All scientific values displayed during the tour are clearly labeled
 * as DEMONSTRATION / SIMULATED DATA, not real INCOIS observations.
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  X,
  ChevronRight,
  CheckCircle2,
  Clock,
  FlaskConical
} from 'lucide-react';

export interface DemoTourStep {
  id: number;
  title: string;
  description: string;
  action?: string;   // What the system is doing
  duration: number;  // Seconds to hold this step
  icon?: string;
}

const DEMO_STEPS: DemoTourStep[] = [
  {
    id: 1,
    title: 'Indian Ocean Overview',
    description: 'We start over the Indian Ocean — the primary focus basin for INCOIS scientific operations. The 3D globe renders real-world geography at scientific precision.',
    action: 'Camera positioned over Indian Ocean (10°N, 72°E)',
    duration: 12,
    icon: '🌊'
  },
  {
    id: 2,
    title: 'Sea Surface Temperature',
    description: 'The thermal layer shows simulated Sea Surface Temperature across the basin. The scientific colorbar maps values to a calibrated thermal palette (°C).',
    action: 'Variable: SST · Depth: 0m · Palette: Thermal',
    duration: 14,
    icon: '🌡️'
  },
  {
    id: 3,
    title: 'Demo Data Integrity',
    description: 'All data shown is DEMONSTRATION / SIMULATED DATA — a deterministic physics-informed engine. The demo-data badge is always visible. No real INCOIS operational data is used.',
    action: 'See header: DEMO DATA badge + provenance panel',
    duration: 12,
    icon: '🔬'
  },
  {
    id: 4,
    title: 'Depth Transect — 100m',
    description: 'Navigating to 100m depth shows the transition from warm surface water to the thermocline. Stratification is visible in the gradient field.',
    action: 'Depth selector → 100m (Mesopelagic boundary)',
    duration: 12,
    icon: '📉'
  },
  {
    id: 5,
    title: 'Timeline Animation',
    description: 'The time control plays through 8 temporal snapshots. Seasonal SST variation and monsoon signature are visible in the field evolution.',
    action: 'Timeline: Play → 8 timesteps · 1 step/sec',
    duration: 14,
    icon: '⏱️'
  },
  {
    id: 6,
    title: 'Ocean Current Vectors',
    description: 'Enabling the Current layer activates animated velocity particles driven by U/V component fields. The Arabian Sea and Bay of Bengal gyres are clearly visible.',
    action: 'Layer Manager → Currents ON → particles stream',
    duration: 14,
    icon: '🌀'
  },
  {
    id: 7,
    title: 'Argo Float Network',
    description: '22 simulated Argo floats are deployed across the Indian Ocean basin. Each represents a real float trajectory class from INCOIS archives.',
    action: 'Layer Manager → Argo Floats ON → float markers appear',
    duration: 12,
    icon: '📡'
  },
  {
    id: 8,
    title: 'Float Selection & Vertical Profile',
    description: 'Clicking float WMO-6902765 loads its full vertical profile — temperature and salinity from 0–2000m depth, color-coded by zone.',
    action: 'Click float → Profile loaded in Telemetry Inspector',
    duration: 16,
    icon: '📊'
  },
  {
    id: 9,
    title: 'Model vs Observation Comparison',
    description: 'The Scientific Comparison engine aligns demo model field values with float observations at each depth level. Bias, RMSE, and MAE are computed.',
    action: 'Trigger Comparison → bias chart renders',
    duration: 16,
    icon: '⚖️'
  },
  {
    id: 10,
    title: 'Underwater Immersion Mode',
    description: 'The camera flies below the surface to 200m. The scene transitions to deep ocean visual mode — sparse light, depth-mapped pressure field.',
    action: 'Camera: FLY_TO underwater (200m depth view)',
    duration: 14,
    icon: '🤿'
  },
  {
    id: 11,
    title: 'Bathymetry Mesh',
    description: 'The seafloor mesh renders accurate Indian Ocean basin topography from ETOPO1-style elevation data, including the Carlsberg Ridge and Sunda Trench.',
    action: 'Layer Manager → Bathymetry ON → seafloor visible',
    duration: 12,
    icon: '⛰️'
  },
  {
    id: 12,
    title: 'Point Probing & Coordinate Inspector',
    description: 'Click any point on the ocean surface to instantly read the interpolated value at that location from the active data layer.',
    action: 'Click ocean → coordinate + SST value shown',
    duration: 12,
    icon: '📍'
  },
  {
    id: 13,
    title: 'Data Export',
    description: 'The Export panel allows downloading the current slice as CSV (for scientific analysis) or PNG (for reporting and publication).',
    action: 'Export → CSV + PNG ready for download',
    duration: 10,
    icon: '💾'
  },
  {
    id: 14,
    title: 'Shareable State URL',
    description: 'Every view state — variable, depth, time, float — is encoded in the URL. Share a precise scientific view with one link.',
    action: 'Share → URL copied to clipboard',
    duration: 10,
    icon: '🔗'
  },
  {
    id: 15,
    title: 'System Summary',
    description: 'OceanXplorer delivers browser-native 3D Indian Ocean visualization, no install required. Ready for INCOIS data integration via REST API.',
    action: '✅ MVP Demo Complete — all 15 capabilities demonstrated',
    duration: 14,
    icon: '🏆'
  }
];

const TOTAL_DURATION = DEMO_STEPS.reduce((acc, s) => acc + s.duration, 0);

interface DemoTourOverlayProps {
  onClose: () => void;
  onStep?: (step: DemoTourStep) => void;
}

export const DemoTourOverlay: React.FC<DemoTourOverlayProps> = ({ onClose, onStep }) => {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [stepElapsed, setStepElapsed] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const step = DEMO_STEPS[currentStepIdx];

  const goToStep = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(DEMO_STEPS.length - 1, idx));
    setCurrentStepIdx(clamped);
    setStepElapsed(0);
    if (onStep) onStep(DEMO_STEPS[clamped]);
  }, [onStep]);

  // Timer tick
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setStepElapsed((prev) => {
          const next = prev + 1;
          if (next >= step.duration) {
            setCurrentStepIdx((si) => {
              const nextSi = si + 1;
              if (nextSi >= DEMO_STEPS.length) {
                setIsPlaying(false);
                return si;
              }
              if (onStep) onStep(DEMO_STEPS[nextSi]);
              return nextSi;
            });
            return 0;
          }
          return next;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isPlaying, step.duration, onStep]);

  const totalElapsedForStep = DEMO_STEPS.slice(0, currentStepIdx).reduce((a, s) => a + s.duration, 0);
  const overallProgress = ((totalElapsedForStep + stepElapsed) / TOTAL_DURATION) * 100;
  const stepProgress = (stepElapsed / step.duration) * 100;
  const minutesLeft = Math.ceil((TOTAL_DURATION - (totalElapsedForStep + stepElapsed)) / 60);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 9999,
      pointerEvents: 'none',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-end',
      padding: '0 0 24px 0'
    }}>
      {/* Step narration card — bottom-center */}
      <div style={{
        pointerEvents: 'all',
        width: '100%',
        maxWidth: '680px',
        background: 'rgba(2, 8, 24, 0.92)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        borderRadius: '14px',
        padding: '18px 20px',
        boxShadow: '0 8px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(56,189,248,0.08)',
        margin: '0 16px'
      }}>
        {/* Overall progress bar */}
        <div style={{
          height: '2px',
          background: 'rgba(56, 189, 248, 0.12)',
          borderRadius: '1px',
          marginBottom: '14px',
          overflow: 'hidden'
        }}>
          <div style={{
            height: '100%',
            width: `${overallProgress}%`,
            background: 'linear-gradient(90deg, #0284c7, #22d3ee)',
            borderRadius: '1px',
            transition: 'width 0.5s ease'
          }} />
        </div>

        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: 34,
              height: 34,
              borderRadius: '8px',
              background: 'rgba(56, 189, 248, 0.12)',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px'
            }}>
              {step.icon}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 700, letterSpacing: '0.08em' }}>
                  STEP {step.id} OF {DEMO_STEPS.length}
                </span>
                <span style={{
                  fontSize: '9px',
                  background: 'rgba(52, 211, 153, 0.12)',
                  border: '1px solid rgba(52, 211, 153, 0.25)',
                  color: '#34d399',
                  borderRadius: '4px',
                  padding: '1px 6px',
                  fontWeight: 700
                }}>
                  JURY DEMO
                </span>
              </div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#f1f5f9', marginTop: '2px' }}>
                {step.title}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#64748b' }}>
              <Clock size={12} />
              <span>~{minutesLeft}m left</span>
            </div>
            <button
              onClick={onClose}
              aria-label="Close demo tour"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#64748b',
                borderRadius: '6px',
                width: '24px',
                height: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={12} />
            </button>
          </div>
        </div>

        {/* Description */}
        <p style={{ fontSize: '12px', color: '#94a3b8', lineHeight: 1.6, margin: '0 0 10px 0' }}>
          {step.description}
        </p>

        {/* Action row */}
        {step.action && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(56, 189, 248, 0.06)',
            borderRadius: '6px',
            padding: '6px 10px',
            marginBottom: '12px'
          }}>
            <ChevronRight size={12} color="#38bdf8" />
            <span style={{ fontSize: '11px', color: '#7dd3fc', fontFamily: 'monospace' }}>
              {step.action}
            </span>
          </div>
        )}

        {/* Step progress bar + controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Controls */}
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={() => goToStep(currentStepIdx - 1)}
              disabled={currentStepIdx === 0}
              aria-label="Previous step"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: currentStepIdx === 0 ? '#334155' : '#94a3b8',
                borderRadius: '6px',
                width: '28px',
                height: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: currentStepIdx === 0 ? 'default' : 'pointer'
              }}
            >
              <SkipBack size={12} />
            </button>

            <button
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause demo' : 'Play demo'}
              style={{
                background: isPlaying ? 'rgba(239, 68, 68, 0.15)' : 'rgba(56, 189, 248, 0.15)',
                border: isPlaying ? '1px solid rgba(239, 68, 68, 0.4)' : '1px solid rgba(56, 189, 248, 0.4)',
                color: isPlaying ? '#f87171' : '#38bdf8',
                borderRadius: '6px',
                width: '28px',
                height: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              {isPlaying ? <Pause size={12} /> : <Play size={12} />}
            </button>

            <button
              onClick={() => goToStep(currentStepIdx + 1)}
              disabled={currentStepIdx === DEMO_STEPS.length - 1}
              aria-label="Next step"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: currentStepIdx === DEMO_STEPS.length - 1 ? '#334155' : '#94a3b8',
                borderRadius: '6px',
                width: '28px',
                height: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: currentStepIdx === DEMO_STEPS.length - 1 ? 'default' : 'pointer'
              }}
            >
              <SkipForward size={12} />
            </button>
          </div>

          {/* Step-level progress bar */}
          <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${stepProgress}%`,
              background: 'rgba(56, 189, 248, 0.6)',
              borderRadius: '2px',
              transition: 'width 0.5s ease'
            }} />
          </div>

          {/* Step dots */}
          <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
            {DEMO_STEPS.map((s, i) => (
              <button
                key={s.id}
                onClick={() => goToStep(i)}
                aria-label={`Jump to step ${s.id}`}
                style={{
                  width: i === currentStepIdx ? '16px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: i < currentStepIdx
                    ? 'rgba(52, 211, 153, 0.6)'
                    : i === currentStepIdx
                    ? '#38bdf8'
                    : 'rgba(255,255,255,0.1)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  padding: 0
                }}
              />
            ))}
          </div>
        </div>

        {/* Completion state */}
        {currentStepIdx === DEMO_STEPS.length - 1 && stepElapsed >= step.duration && (
          <div style={{
            marginTop: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#34d399',
            fontSize: '12px',
            fontWeight: 700
          }}>
            <CheckCircle2 size={14} />
            <span>Demo complete — all 15 capabilities demonstrated in {Math.floor(TOTAL_DURATION / 60)}m {TOTAL_DURATION % 60}s</span>
          </div>
        )}
      </div>

      {/* Scientific data integrity badge — always visible during demo */}
      <div style={{
        pointerEvents: 'all',
        position: 'fixed',
        top: '72px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        background: 'rgba(2, 8, 24, 0.88)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(251, 191, 36, 0.35)',
        borderRadius: '20px',
        padding: '4px 14px',
        zIndex: 10000
      }}>
        <FlaskConical size={11} color="#fbbf24" />
        <span style={{ fontSize: '10px', fontWeight: 700, color: '#fbbf24', letterSpacing: '0.06em' }}>
          DEMONSTRATION DATA — NOT REAL INCOIS OBSERVATIONS
        </span>
      </div>
    </div>
  );
};

export default DemoTourOverlay;

import React, { useEffect } from 'react';
import { TimeStep } from '../types/contracts';
import { Play, Pause, SkipBack, SkipForward, Clock } from 'lucide-react';

interface TimeControlProps {
  times: TimeStep[];
  selectedIndex: number;
  isPlaying: boolean;
  playbackFps: number;
  onSelectIndex: (idx: number) => void;
  onTogglePlay: () => void;
  onSetFps: (fps: number) => void;
}

export const TimeControl: React.FC<TimeControlProps> = ({
  times,
  selectedIndex,
  isPlaying,
  playbackFps,
  onSelectIndex,
  onTogglePlay,
  onSetFps
}) => {
  const activeTime = times[selectedIndex] || times[0];

  // Automatic playback timer loop
  useEffect(() => {
    if (!isPlaying || times.length <= 1) return;

    const interval = setInterval(() => {
      onSelectIndex((selectedIndex + 1) % times.length);
    }, 1000 / playbackFps);

    return () => clearInterval(interval);
  }, [isPlaying, selectedIndex, times.length, playbackFps, onSelectIndex]);

  const stepBackward = () => {
    onSelectIndex((selectedIndex - 1 + times.length) % times.length);
  };

  const stepForward = () => {
    onSelectIndex((selectedIndex + 1) % times.length);
  };

  return (
    <section aria-label="Simulation Time Controls" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '6px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Clock size={14} color="#38bdf8" />
          <h2 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>
            Temporal Horizon
          </h2>
        </div>
        <span className="mono" style={{ fontSize: '10px', color: '#38bdf8', fontWeight: 600 }}>
          {activeTime?.label || 'STATIC'}
        </span>
      </div>

      {/* Playback Buttons & Speed Selector */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            onClick={stepBackward}
            title="Previous Timestep"
            aria-label="Previous Timestep"
            style={{
              padding: '6px',
              borderRadius: '4px',
              border: '1px solid var(--border-subtle)',
              background: 'rgba(255,255,255,0.04)',
              color: 'var(--text-main)',
              cursor: 'pointer'
            }}
          >
            <SkipBack size={13} />
          </button>

          <button
            onClick={onTogglePlay}
            title={isPlaying ? 'Pause Animation' : 'Play Time Animation'}
            aria-label={isPlaying ? 'Pause Time Animation' : 'Play Time Animation'}
            style={{
              padding: '6px 12px',
              borderRadius: '4px',
              border: isPlaying ? '1px solid #f59e0b' : '1px solid #0284c7',
              background: isPlaying ? 'rgba(245, 158, 11, 0.2)' : 'rgba(2, 132, 199, 0.25)',
              color: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '11px',
              fontWeight: 600
            }}
          >
            {isPlaying ? <Pause size={13} color="#fbbf24" /> : <Play size={13} color="#38bdf8" />}
            <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
          </button>

          <button
            onClick={stepForward}
            title="Next Timestep"
            aria-label="Next Timestep"
            style={{
              padding: '6px',
              borderRadius: '4px',
              border: '1px solid var(--border-subtle)',
              background: 'rgba(255,255,255,0.04)',
              color: 'var(--text-main)',
              cursor: 'pointer'
            }}
          >
            <SkipForward size={13} />
          </button>
        </div>

        {/* Speed toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px' }}>
          <span style={{ color: 'var(--text-dim)' }}>SPEED:</span>
          {[0.5, 1.0, 2.0].map((rate) => (
            <button
              key={rate}
              onClick={() => onSetFps(rate)}
              style={{
                padding: '2px 5px',
                borderRadius: '3px',
                border: playbackFps === rate ? '1px solid #06b6d4' : '1px solid var(--border-subtle)',
                background: playbackFps === rate ? 'rgba(6, 182, 212, 0.2)' : 'transparent',
                color: playbackFps === rate ? '#38bdf8' : 'var(--text-muted)',
                cursor: 'pointer',
                fontSize: '10px',
                fontWeight: 600
              }}
            >
              {rate}x
            </button>
          ))}
        </div>
      </div>

      {/* Timeline track */}
      <input
        type="range"
        min={0}
        max={Math.max(0, times.length - 1)}
        step={1}
        value={selectedIndex}
        onChange={(e) => onSelectIndex(Number(e.target.value))}
        aria-label="Time horizon timeline slider"
        style={{
          width: '100%',
          accentColor: 'var(--color-primary)',
          cursor: 'pointer'
        }}
      />
    </section>
  );
};

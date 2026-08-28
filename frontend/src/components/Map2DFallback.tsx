import React, { useRef, useEffect } from 'react';
import { ScientificSlice, Observation, VariableKey } from '../types/contracts';
import { getColormapRGB } from '../ocean3d/OceanViewerEngine';
import { DepthRuler } from './DepthRuler';
import { Navigation } from 'lucide-react';

interface Map2DFallbackProps {
  slice: ScientificSlice | null;
  variable: VariableKey;
  depthMeters: number;
  timeIso: string;
  palette: string;
  isReversed: boolean;
  observations: Observation[];
  selectedFloatId: string | null;
  onProbeCoordinate: (lat: number, lon: number) => void;
  onSelectFloat: (id: string) => void;
}

export const Map2DFallback: React.FC<Map2DFallbackProps> = ({
  slice,
  depthMeters,
  palette,
  isReversed,
  observations,
  selectedFloatId,
  onProbeCoordinate,
  onSelectFloat
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Background deep ocean
    ctx.fillStyle = '#020814';
    ctx.fillRect(0, 0, width, height);

    // Draw 2D Data Slice Raster
    if (slice && slice.values) {
      const rows = slice.resolution.rows;
      const cols = slice.resolution.cols;
      const cellW = width / cols;
      const cellH = height / rows;
      const minObs = slice.minObserved ?? 4.0;
      const maxObs = slice.maxObserved ?? 32.0;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const val = slice.values[r]?.[c];
          if (val !== null && val !== undefined && !isNaN(val)) {
            const [red, green, blue] = getColormapRGB(val, minObs, maxObs, palette, isReversed);
            ctx.fillStyle = `rgb(${Math.round(red * 255)}, ${Math.round(green * 255)}, ${Math.round(blue * 255)})`;
            ctx.fillRect(c * cellW, r * cellH, cellW + 1, cellH + 1);
          } else {
            // Land or missing
            ctx.fillStyle = '#0f241a';
            ctx.fillRect(c * cellW, r * cellH, cellW + 1, cellH + 1);
          }
        }
      }
    }

    // Draw Lat/Lon Graticule Lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
    ctx.lineWidth = 1;
    ctx.font = '9px monospace';
    ctx.fillStyle = 'rgba(56, 189, 248, 0.7)';

    for (let lat = -10; lat <= 20; lat += 10) {
      const y = ((25.0 - lat) / 40.0) * height;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
      ctx.fillText(`${lat >= 0 ? `${lat}°N` : `${Math.abs(lat)}°S`}`, 6, y - 4);
    }

    for (let lon = 50; lon <= 95; lon += 10) {
      const x = ((lon - 45.0) / 55.0) * width;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
      ctx.fillText(`${lon}°E`, x + 4, height - 6);
    }

    // Draw In-Situ Float Pins
    for (const obs of observations) {
      const x = ((obs.lon - 45.0) / 55.0) * width;
      const y = ((25.0 - obs.lat) / 40.0) * height;
      const isSelected = obs.id === selectedFloatId;

      ctx.beginPath();
      ctx.arc(x, y, isSelected ? 7 : 4, 0, Math.PI * 2);
      ctx.fillStyle = isSelected ? '#06b6d4' : '#f97316';
      ctx.fill();
      ctx.lineWidth = isSelected ? 2 : 1;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      if (isSelected) {
        ctx.fillStyle = '#06b6d4';
        ctx.font = 'bold 10px monospace';
        ctx.fillText(obs.platformId, x + 10, y + 3);
      }
    }
  }, [slice, palette, isReversed, observations, selectedFloatId]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const fx = (e.clientX - rect.left) / rect.width;
    const fy = (e.clientY - rect.top) / rect.height;

    const lon = 45.0 + fx * 55.0;
    const lat = 25.0 - fy * 40.0;

    // Check float hit
    for (const obs of observations) {
      const dist = Math.sqrt(Math.pow(obs.lon - lon, 2) + Math.pow(obs.lat - lat, 2));
      if (dist < 1.5) {
        onSelectFloat(obs.id);
        return;
      }
    }

    onProbeCoordinate(Math.round(lat * 10) / 10, Math.round(lon * 10) / 10);
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: '#020814' }}>
      <canvas
        ref={canvasRef}
        width={1000}
        height={720}
        onClick={handleClick}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          cursor: 'crosshair'
        }}
      />

      {/* 2D Fallback Header Tag */}
      <div style={{
        position: 'absolute',
        top: '14px',
        left: '14px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(8px)',
        padding: '6px 12px',
        borderRadius: '6px',
        border: '1px solid rgba(52, 211, 153, 0.3)',
        fontSize: '11px',
        zIndex: 10
      }}>
        <Navigation size={13} color="#34d399" />
        <span className="mono" style={{ color: '#34d399', fontWeight: 700 }}>2D CARTESIAN FALLBACK VIEW</span>
        <span className="mono" style={{ color: 'var(--text-dim)' }}>[45°E–100°E | 15°S–25°N]</span>
      </div>

      {/* Depth Ruler HUD */}
      <DepthRuler depthMeters={depthMeters} />
    </div>
  );
};

export default Map2DFallback;

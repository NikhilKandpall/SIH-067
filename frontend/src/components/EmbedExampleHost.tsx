/**
 * EmbedExampleHost — Demonstration Host Application for OceanViewer
 * 
 * Shows how a 3rd party or host application embeds <OceanViewer />
 * with external programmatic controls and callback telemetry listeners.
 */

import React, { useState, useRef } from 'react';
import { OceanViewer, OceanViewerHandle } from '../ocean3d/OceanViewer';
import { VariableKey } from '../types/contracts';
import { Sliders, Radio, ArrowLeft } from 'lucide-react';

interface EmbedExampleHostProps {
  onBackToWorkstation: () => void;
}

export const EmbedExampleHost: React.FC<EmbedExampleHostProps> = ({ onBackToWorkstation }) => {
  const viewerRef = useRef<OceanViewerHandle>(null);

  // Host state
  const [variable, setVariable] = useState<VariableKey>('temperature');
  const [depth, setDepth] = useState<number>(0);
  const [showCurrents, setShowCurrents] = useState<boolean>(true);
  const [showArgo, setShowArgo] = useState<boolean>(true);
  const [showBathymetry, setShowBathymetry] = useState<boolean>(true);
  const [colormap, setColormap] = useState<string>('Thermal');
  
  // Event log
  const [eventLogs, setEventLogs] = useState<string[]>([
    '[INIT] OceanViewer embedded into Host Application container',
    '[READY] Three.js WebGL context mounted'
  ]);

  const addLog = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setEventLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 15)]);
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      width: '100vw',
      background: '#0b0f19',
      color: '#f8fafc',
      fontFamily: 'Inter, system-ui, sans-serif',
      padding: '16px',
      boxSizing: 'border-box',
      gap: '12px'
    }}>
      {/* Host App Top Navigation */}
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: '#1e293b',
        border: '1px solid #334155',
        borderRadius: '8px',
        padding: '10px 16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={onBackToWorkstation}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid #475569',
              color: '#ffffff',
              borderRadius: '6px',
              padding: '6px 12px',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <ArrowLeft size={14} />
            <span>Back to Full Workstation</span>
          </button>

          <div>
            <h1 style={{ fontSize: '15px', fontWeight: 700, margin: 0 }}>
              Host Application Embedding Demo (Phase 12)
            </h1>
            <span style={{ fontSize: '10.5px', color: '#94a3b8' }}>
              Standalone <code style={{ color: '#38bdf8' }}>&lt;OceanViewer autoFetch /&gt;</code> integration testbed
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', background: 'rgba(16, 185, 129, 0.15)', color: '#34d399', padding: '3px 8px', borderRadius: '4px', fontWeight: 600 }}>
            EMBEDDED MODE
          </span>
        </div>
      </header>

      {/* Main Split Layout: Controls & Embed Container */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '320px 1fr 300px', gap: '12px', minHeight: 0 }}>
        
        {/* Left: Host External Programmatic Controls */}
        <div style={{
          background: '#1e293b',
          border: '1px solid #334155',
          borderRadius: '8px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          overflowY: 'auto'
        }}>
          <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Sliders size={14} />
            <span>Host Controls</span>
          </div>

          {/* Variable Selector */}
          <div>
            <label style={{ fontSize: '11px', color: '#94a3b8', display: 'block', marginBottom: '6px' }}>
              Active Variable
            </label>
            <select
              value={variable}
              onChange={(e) => {
                const v = e.target.value as VariableKey;
                setVariable(v);
                addLog(`Host changed variable to: ${v}`);
              }}
              style={{
                width: '100%',
                background: '#0f172a',
                border: '1px solid #475569',
                color: '#ffffff',
                borderRadius: '6px',
                padding: '8px',
                fontSize: '12px'
              }}
            >
              <option value="temperature">Sea Surface Temperature (°C)</option>
              <option value="salinity">Practical Salinity (PSU)</option>
              <option value="current_u">Eastward Current (m/s)</option>
              <option value="chlorophyll">Chlorophyll-a (mg/m³)</option>
            </select>
          </div>

          {/* Depth Slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <label style={{ fontSize: '11px', color: '#94a3b8' }}>Depth Stratum</label>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#fbbf24' }}>{depth} m</span>
            </div>
            <input
              type="range"
              min={0}
              max={2000}
              step={100}
              value={depth}
              onChange={(e) => {
                const d = Number(e.target.value);
                setDepth(d);
                addLog(`Host changed depth to: ${d}m`);
              }}
              style={{ width: '100%' }}
            />
          </div>

          {/* Layer Toggles */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '11px', color: '#94a3b8' }}>Layer Toggles</label>
            
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={showCurrents}
                onChange={(e) => {
                  setShowCurrents(e.target.checked);
                  addLog(`Host toggled currents: ${e.target.checked}`);
                }}
              />
              <span>Velocity Flow Particles</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={showArgo}
                onChange={(e) => {
                  setShowArgo(e.target.checked);
                  addLog(`Host toggled Argo floats: ${e.target.checked}`);
                }}
              />
              <span>In-Situ Float Markers</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={showBathymetry}
                onChange={(e) => {
                  setShowBathymetry(e.target.checked);
                  addLog(`Host toggled Bathymetry: ${e.target.checked}`);
                }}
              />
              <span>3D Bathymetric Relief</span>
            </label>
          </div>

          {/* Colormap Selector */}
          <div>
            <label style={{ fontSize: '11px', color: '#94a3b8', display: 'block', marginBottom: '6px' }}>
              Scientific Colormap
            </label>
            <select
              value={colormap}
              onChange={(e) => {
                const c = e.target.value;
                setColormap(c);
                viewerRef.current?.setColorScale(c, false);
                addLog(`Host updated colormap: ${c}`);
              }}
              style={{
                width: '100%',
                background: '#0f172a',
                border: '1px solid #475569',
                color: '#ffffff',
                borderRadius: '6px',
                padding: '8px',
                fontSize: '12px'
              }}
            >
              <option value="Thermal">Thermal (Standard)</option>
              <option value="Viridis">Viridis (Colorblind-Safe)</option>
              <option value="Coolwarm">Coolwarm (Diverging)</option>
              <option value="Spectral">Spectral (Multi-Hue)</option>
            </select>
          </div>

          {/* Imperative FlyTo Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '11px', color: '#94a3b8' }}>Programmatic Camera Flights</label>
            <button
              onClick={() => {
                viewerRef.current?.flyTo('ARABIAN_SEA');
                addLog('viewerRef.current.flyTo("ARABIAN_SEA")');
              }}
              style={{
                background: '#0f172a',
                border: '1px solid #475569',
                color: '#38bdf8',
                borderRadius: '4px',
                padding: '6px',
                fontSize: '11px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              ✈ Fly to Arabian Sea
            </button>
            <button
              onClick={() => {
                viewerRef.current?.flyTo('BAY_OF_BENGAL');
                addLog('viewerRef.current.flyTo("BAY_OF_BENGAL")');
              }}
              style={{
                background: '#0f172a',
                border: '1px solid #475569',
                color: '#38bdf8',
                borderRadius: '4px',
                padding: '6px',
                fontSize: '11px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              ✈ Fly to Bay of Bengal
            </button>
            <button
              onClick={() => {
                viewerRef.current?.resetCamera();
                addLog('viewerRef.current.resetCamera()');
              }}
              style={{
                background: '#0f172a',
                border: '1px solid #475569',
                color: '#38bdf8',
                borderRadius: '4px',
                padding: '6px',
                fontSize: '11px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              ↺ Reset Overview
            </button>
          </div>
        </div>

        {/* Center: Embed Container with the Real OceanViewer */}
        <div style={{
          background: '#020814',
          border: '1px solid #334155',
          borderRadius: '8px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <OceanViewer
            ref={viewerRef}
            dataset="incois-demo-hindcast-01"
            variable={variable}
            depth={depth}
            time="2026-08-20T00:00:00Z"
            showCurrents={showCurrents}
            showArgo={showArgo}
            showBathymetry={showBathymetry}
            colormap={colormap}
            autoFetch={true}
            onProbeCoordinate={(lat, lon) => {
              addLog(`CALLBACK onProbeCoordinate: [${lat}°N, ${lon}°E]`);
            }}
            onSelectFloat={(floatId) => {
              addLog(`CALLBACK onSelectFloat: "${floatId}"`);
            }}
            onError={(err) => {
              addLog(`CALLBACK onError: ${err.message}`);
            }}
          />
        </div>

        {/* Right: Real-time Host Callback Event Log */}
        <div style={{
          background: '#1e293b',
          border: '1px solid #334155',
          borderRadius: '8px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          overflow: 'hidden'
        }}>
          <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: '#34d399', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Radio size={14} />
            <span>Host Callback Telemetry</span>
          </div>

          <div style={{
            flex: 1,
            background: '#0f172a',
            border: '1px solid #334155',
            borderRadius: '6px',
            padding: '10px',
            overflowY: 'auto',
            fontFamily: 'monospace',
            fontSize: '10.5px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            color: '#94a3b8'
          }}>
            {eventLogs.map((log, idx) => (
              <div key={idx} style={{ color: log.includes('CALLBACK') ? '#38bdf8' : '#cbd5e1' }}>
                {log}
              </div>
            ))}
          </div>

          <button
            onClick={() => setEventLogs(['[CLEARED] Event log cleared'])}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid #475569',
              color: '#94a3b8',
              borderRadius: '4px',
              padding: '4px 8px',
              fontSize: '10px',
              cursor: 'pointer'
            }}
          >
            Clear Log
          </button>
        </div>

      </div>
    </div>
  );
};

export default EmbedExampleHost;

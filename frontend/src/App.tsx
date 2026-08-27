import React, { useState, useEffect, useCallback } from 'react';
import { ApiClient } from './services/apiClient';
import {
  Dataset,
  DepthLevel,
  TimeStep,
  VariableKey,
  ScientificSlice,
  Observation,
  Profile,
  Track,
  ComparisonResult
} from './types/contracts';
import { INITIAL_APP_STATE, AppState } from './types/state';
import { VARIABLE_REGISTRY } from './types/variables';
import { Header } from './components/Header';
import { VariableSelector } from './components/VariableSelector';
import { DepthControl } from './components/DepthControl';
import { TimeControl } from './components/TimeControl';
import { LayerManager } from './components/LayerManager';
import { TelemetryInspector } from './components/TelemetryInspector';
import { ComparisonPanel } from './components/ComparisonPanel';
import { ScientificColorbar } from './components/ScientificColorbar';
import { TimelineOverlay } from './components/TimelineOverlay';
import { OceanViewer } from './ocean3d/OceanViewer';
import { AlertCircle, Sliders, ChevronLeft, ChevronRight } from 'lucide-react';

export const App: React.FC = () => {
  const [state, setState] = useState<AppState>(INITIAL_APP_STATE);
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [depths, setDepths] = useState<DepthLevel[]>([]);
  const [times, setTimes] = useState<TimeStep[]>([]);
  const [observations, setObservations] = useState<Observation[]>([]);
  const [activeSlice, setActiveSlice] = useState<ScientificSlice | null>(null);
  const [activeProfile, setActiveProfile] = useState<Profile | null>(null);
  const [activeTrack, setActiveTrack] = useState<Track | null>(null);
  const [activeComparison, setActiveComparison] = useState<ComparisonResult | null>(null);
  const [activePalette, setActivePalette] = useState<string>('Thermal');
  const [isReversed, setIsReversed] = useState<boolean>(false);
  
  const [engineStatus, setEngineStatus] = useState<string>('CHECKING...');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Responsive sidebar toggles
  const [leftPanelOpen, setLeftPanelOpen] = useState<boolean>(true);
  const [rightPanelOpen, setRightPanelOpen] = useState<boolean>(true);

  // 1. Initial Metadata & Catalog Bootstrap
  useEffect(() => {
    let mounted = true;

    async function bootstrap() {
      try {
        setIsLoading(true);
        const [health, dsList, depthList, timeList, obsList] = await Promise.all([
          ApiClient.getHealth().catch(() => ({ status: 'STANDALONE' })),
          ApiClient.getDatasets().catch(() => []),
          ApiClient.getDepths().catch(() => []),
          ApiClient.getTimes().catch(() => []),
          ApiClient.getObservations().catch(() => [])
        ]);

        if (!mounted) return;

        setEngineStatus(health.status || 'ONLINE');
        setDatasets(dsList);
        setDepths(depthList);
        setTimes(timeList);
        setObservations(obsList);

        // Probe initial location in central Arabian Sea
        probeCoordinate(12.5, 66.2, 0, 'temperature', timeList[0]?.isoString || '2026-08-20T00:00:00Z');
      } catch (err: any) {
        if (mounted) {
          setErrorMessage(err.message || 'Failed to initialize scientific workspace');
        }
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    bootstrap();
    return () => { mounted = false; };
  }, []);

  const [velocityU, setVelocityU] = useState<ScientificSlice | null>(null);
  const [velocityV, setVelocityV] = useState<ScientificSlice | null>(null);

  // 2. Fetch Active Slice on Variable / Depth / Time Change
  const fetchCurrentSlice = useCallback(async () => {
    if (depths.length === 0 || times.length === 0) return;
    const depthObj = depths[state.selectedDepthIndex] || depths[0];
    const timeObj = times[state.selectedTimeIndex] || times[0];

    try {
      setIsLoading(true);
      const [slice, uSlice, vSlice] = await Promise.all([
        ApiClient.getSlice({
          variable: state.selectedVariable,
          depthMeters: depthObj.depthMeters,
          timeIso: timeObj.isoString,
          datasetId: state.selectedDatasetId
        }),
        state.layers.velocityVectors.visible
          ? ApiClient.getSlice({
              variable: 'current_u',
              depthMeters: depthObj.depthMeters,
              timeIso: timeObj.isoString,
              datasetId: state.selectedDatasetId
            }).catch(() => null)
          : Promise.resolve(null),
        state.layers.velocityVectors.visible
          ? ApiClient.getSlice({
              variable: 'current_v',
              depthMeters: depthObj.depthMeters,
              timeIso: timeObj.isoString,
              datasetId: state.selectedDatasetId
            }).catch(() => null)
          : Promise.resolve(null)
      ]);

      setActiveSlice(slice);
      setVelocityU(uSlice);
      setVelocityV(vSlice);
      setErrorMessage(null);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to fetch scientific slice');
    } finally {
      setIsLoading(false);
    }
  }, [state.selectedVariable, state.selectedDepthIndex, state.selectedTimeIndex, state.selectedDatasetId, state.layers.velocityVectors.visible, depths, times]);

  useEffect(() => {
    fetchCurrentSlice();
  }, [fetchCurrentSlice]);

  // 3. Probing Coordinate Logic
  const probeCoordinate = useCallback((
    lat: number,
    lon: number,
    depthM?: number,
    variable?: VariableKey,
    timeIsoStr?: string
  ) => {
    const curDepthM = depthM !== undefined ? depthM : (depths[state.selectedDepthIndex]?.depthMeters || 0);
    const curVar = variable || state.selectedVariable;
    const curTimeIso = timeIsoStr || (times[state.selectedTimeIndex]?.isoString || '2026-08-20T00:00:00Z');
    const varMeta = VARIABLE_REGISTRY[curVar];

    // Compute synthetic sample value or inspect from current slice
    let sampledVal: number | null = null;
    let quality: 'GOOD' | 'LAND' | 'MISSING' = 'GOOD';

    if (activeSlice && activeSlice.values) {
      // Map lat/lon to grid indices
      const row = Math.round((25.0 - lat) / 1.0);
      const col = Math.round((lon - 45.0) / 1.0);
      if (row >= 0 && row < activeSlice.values.length && col >= 0 && col < activeSlice.values[0].length) {
        sampledVal = activeSlice.values[row][col];
      }
    }

    // Default fallback if outside active slice memory
    if (sampledVal === null) {
      if ((lat >= 8.0 && lat <= 25.0 && lon >= 70.0 && lon <= 86.0) || (lat >= 12.0 && lon <= 55.0)) {
        quality = 'LAND';
        sampledVal = null;
      } else {
        sampledVal = curVar === 'temperature' ? 28.5 - (curDepthM / 200) * 12 : 35.2;
        sampledVal = Math.round(sampledVal * 100) / 100;
      }
    }

    setState((prev) => ({
      ...prev,
      probedLocation: {
        lat,
        lon,
        depthMeters: curDepthM,
        value: sampledVal,
        variable: curVar,
        units: varMeta ? varMeta.units : '',
        timestamp: curTimeIso.replace('T', ' ').replace('Z', ' UTC'),
        quality
      }
    }));
  }, [activeSlice, depths, state.selectedDepthIndex, state.selectedVariable, state.selectedTimeIndex, times]);

  // 4. Select In-situ Float & Load Vertical Profile & Trajectory Track
  const selectFloat = async (id: string) => {
    setState((prev) => ({ ...prev, selectedObservationId: id }));
    try {
      const [profile, track] = await Promise.all([
        ApiClient.getProfile(id).catch(() => null),
        ApiClient.getTrack(id).catch(() => null)
      ]);
      setActiveProfile(profile);
      setActiveTrack(track);
      setActiveComparison(null);
    } catch {
      setActiveProfile(null);
      setActiveTrack(null);
      setActiveComparison(null);
    }
  };

  // 5. Trigger Scientific Model vs Observation Comparison (Phase 8)
  const triggerComparison = async () => {
    if (!state.selectedObservationId) return;
    try {
      setIsLoading(true);
      const res = await ApiClient.getComparison({
        profileId: state.selectedObservationId,
        variable: state.selectedVariable,
        datasetId: state.selectedDatasetId
      });
      setActiveComparison(res);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to compute scientific comparison');
    } finally {
      setIsLoading(false);
    }
  };

  const activeDepthObj = depths[state.selectedDepthIndex] || { depthMeters: 0, label: '0m', id: '0', zone: 'EPIPELAGIC' };
  const activeTimeObj = times[state.selectedTimeIndex] || { isoString: '2026-08-20T00:00:00Z', label: '2026-08-20 00:00 UTC', epochMs: 0 };
  const activeDataset = datasets.find((d) => d.id === state.selectedDatasetId) || {
    id: 'incois-demo-hindcast-01',
    title: 'INCOIS Indian Ocean Numerical Reanalysis',
    isDemo: true
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', background: 'var(--bg-deep)', overflow: 'hidden' }}>
      
      {/* Header Bar */}
      <Header
        engineStatus={engineStatus}
        datasetName={activeDataset.title}
        isLive={false}
        isLoading={isLoading}
        onRefresh={fetchCurrentSlice}
      />

      {/* Error Notification Banner if any */}
      {errorMessage && (
        <div style={{
          margin: '8px 14px 0 14px',
          padding: '8px 14px',
          background: 'rgba(239, 68, 68, 0.2)',
          border: '1px solid rgba(239, 68, 68, 0.4)',
          borderRadius: '6px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '12px',
          color: '#fca5a5',
          zIndex: 30
        }}>
          <AlertCircle size={15} color="#ef4444" />
          <span>{errorMessage}</span>
          <button
            onClick={() => setErrorMessage(null)}
            style={{ marginLeft: 'auto', background: 'transparent', border: 'none', color: '#fca5a5', cursor: 'pointer', fontWeight: 700 }}
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Workstation 3-Column Layout */}
      <main style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: `${leftPanelOpen ? '320px' : '48px'} 1fr ${rightPanelOpen ? '340px' : '48px'}`,
        gap: '12px',
        padding: '10px 14px 14px 14px',
        overflow: 'hidden',
        transition: 'grid-template-columns 0.2s ease'
      }}>

        {/* LEFT PANEL: Variables, Depth, Time & Layers */}
        <aside
          className="glass-panel"
          style={{
            padding: leftPanelOpen ? '14px' : '10px 6px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            overflowY: leftPanelOpen ? 'auto' : 'hidden',
            overflowX: 'hidden'
          }}
        >
          <div style={{ display: 'flex', justifyContent: leftPanelOpen ? 'space-between' : 'center', alignItems: 'center' }}>
            {leftPanelOpen && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sliders size={14} color="#38bdf8" />
                <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Control Room
                </span>
              </div>
            )}
            <button
              onClick={() => setLeftPanelOpen(!leftPanelOpen)}
              title={leftPanelOpen ? 'Collapse Controls' : 'Expand Controls'}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-muted)',
                borderRadius: '4px',
                padding: '4px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              {leftPanelOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
            </button>
          </div>

          {leftPanelOpen && (
            <>
              {/* 1. Variable Selector */}
              <VariableSelector
                selectedVariable={state.selectedVariable}
                onSelect={(v) => setState((prev) => ({ ...prev, selectedVariable: v }))}
              />

              {/* 2. Vertical Depth Level */}
              <DepthControl
                depths={depths}
                selectedIndex={state.selectedDepthIndex}
                onSelectIndex={(idx) => setState((prev) => ({ ...prev, selectedDepthIndex: idx }))}
              />

              {/* 3. Time Horizon */}
              <TimeControl
                times={times}
                selectedIndex={state.selectedTimeIndex}
                isPlaying={state.isPlayingTime}
                playbackFps={state.playbackFps}
                onSelectIndex={(idx) => setState((prev) => ({ ...prev, selectedTimeIndex: idx }))}
                onTogglePlay={() => setState((prev) => ({ ...prev, isPlayingTime: !prev.isPlayingTime }))}
                onSetFps={(fps) => setState((prev) => ({ ...prev, playbackFps: fps }))}
              />

              {/* 4. Visual Layer Manager */}
              <LayerManager
                layers={state.layers}
                onToggleLayer={(id) => setState((prev) => ({
                  ...prev,
                  layers: {
                    ...prev.layers,
                    [id]: { ...prev.layers[id as keyof typeof prev.layers], visible: !prev.layers[id as keyof typeof prev.layers].visible }
                  }
                }))}
                onChangeOpacity={(id, opacity) => setState((prev) => ({
                  ...prev,
                  layers: {
                    ...prev.layers,
                    [id]: { ...prev.layers[id as keyof typeof prev.layers], opacity }
                  }
                }))}
              />
            </>
          )}
        </aside>

        {/* CENTER: 3D Visualization Area + HUD Overlays */}
        <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          
          {/* Central 3D Ocean Canvas Viewport */}
          <OceanViewer
            dataset={state.selectedDatasetId}
            variable={state.selectedVariable}
            depth={activeDepthObj.depthMeters}
            time={activeTimeObj.isoString}
            showCurrents={state.layers.velocityVectors.visible}
            showArgo={state.layers.argoFloats.visible}
            showBathymetry={state.layers.bathymetryMesh?.visible ?? false}
            slice={activeSlice}
            velocityU={velocityU}
            velocityV={velocityV}
            observations={observations}
            selectedFloatId={state.selectedObservationId}
            track={activeTrack}
            colormap={activePalette}
            reverseColor={isReversed}
            onProbeCoordinate={(lat, lon) => probeCoordinate(lat, lon)}
            onSelectFloat={selectFloat}
          />

          {/* Floating Bottom Overlays: Scientific Colorbar & Timeline */}
          <div style={{
            position: 'absolute',
            bottom: '16px',
            left: '16px',
            right: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '16px',
            pointerEvents: 'none',
            zIndex: 10
          }}>
            <div style={{ pointerEvents: 'auto' }}>
              <ScientificColorbar
                variable={state.selectedVariable}
                minObserved={activeSlice?.minObserved}
                maxObserved={activeSlice?.maxObserved}
                probedValue={state.probedLocation?.value}
                activePalette={activePalette}
                isReversed={isReversed}
                onPaletteChange={(palette, rev) => {
                  setActivePalette(palette);
                  setIsReversed(rev);
                }}
              />
            </div>

            <div style={{ pointerEvents: 'auto' }}>
              <TimelineOverlay
                times={times}
                selectedIndex={state.selectedTimeIndex}
                onSelectIndex={(idx) => setState((prev) => ({ ...prev, selectedTimeIndex: idx }))}
              />
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Point Inspector & Argo Telemetry */}
        <aside
          className="glass-panel"
          style={{
            padding: rightPanelOpen ? '14px' : '10px 6px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            overflowY: rightPanelOpen ? 'auto' : 'hidden',
            overflowX: 'hidden'
          }}
        >
          <div style={{ display: 'flex', justifyContent: rightPanelOpen ? 'space-between' : 'center', alignItems: 'center' }}>
            <button
              onClick={() => setRightPanelOpen(!rightPanelOpen)}
              title={rightPanelOpen ? 'Collapse Inspector' : 'Expand Inspector'}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-muted)',
                borderRadius: '4px',
                padding: '4px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              {rightPanelOpen ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            </button>
            {rightPanelOpen && (
              <span style={{ fontSize: '11px', color: 'var(--text-dim)', fontWeight: 600 }}>
                TELEMETRY INSPECTION
              </span>
            )}
          </div>

          {rightPanelOpen && (
            <TelemetryInspector
              selectedLocation={state.probedLocation}
              datasetId={state.selectedDatasetId}
              datasetName={activeDataset.title}
              observations={observations}
              selectedFloatId={state.selectedObservationId}
              activeProfile={activeProfile}
              onSelectFloat={selectFloat}
              onProbeCoordinate={(lat, lon) => probeCoordinate(lat, lon)}
              onTriggerComparison={triggerComparison}
            />
          )}
        </aside>

      </main>

      {/* Floating Scientific Model vs Observation Comparison Panel */}
      {activeComparison && (
        <ComparisonPanel
          comparison={activeComparison}
          onClose={() => setActiveComparison(null)}
        />
      )}
    </div>
  );
};

export default App;

import React, { useState, useEffect, useCallback, useMemo } from 'react';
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
import { OceanViewer, OceanViewerHandle } from './ocean3d/OceanViewer';
import { ProvenanceDrawer } from './components/ProvenanceDrawer';
import { SearchModal, SearchResult } from './components/SearchModal';
import { ShareModal } from './components/ShareModal';
import { ExportModal } from './components/ExportModal';
import { AccessibilityModal } from './components/AccessibilityModal';
import { Map2DFallback } from './components/Map2DFallback';
import { EmbedExampleHost } from './components/EmbedExampleHost';
import { ViewportErrorBoundary, ErrorBoundary } from './components/ErrorBoundary';
import { LoadingOverlay } from './components/LoadingOverlay';
import { DemoTourOverlay, DemoTourStep } from './components/DemoTourOverlay';
import { UrlStateService } from './services/urlState';
import { AlertCircle, Sliders, ChevronLeft, ChevronRight } from 'lucide-react';

export const App: React.FC = () => {
  const [state, setState] = useState<AppState>(INITIAL_APP_STATE);
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [depths, setDepths] = useState<DepthLevel[]>([]);
  const [times, setTimes] = useState<TimeStep[]>([]);
  const [observations, setObservations] = useState<Observation[]>([]);
  const [serverMetadata, setServerMetadata] = useState<Record<string, unknown> | null>(null);
  const [activeSlice, setActiveSlice] = useState<ScientificSlice | null>(null);
  const [activeProfile, setActiveProfile] = useState<Profile | null>(null);
  const [activeTrack, setActiveTrack] = useState<Track | null>(null);
  const [activeComparison, setActiveComparison] = useState<ComparisonResult | null>(null);
  const [activePalette, setActivePalette] = useState<string>('Thermal');
  const [isReversed, setIsReversed] = useState<boolean>(false);
  
  const [engineStatus, setEngineStatus] = useState<string>('CHECKING...');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Phase 11, 12, 14: Modals, visual accessibility, embed demo, and jury tour states
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isShareOpen, setIsShareOpen] = useState<boolean>(false);
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);
  const [isA11yOpen, setIsA11yOpen] = useState<boolean>(false);
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [is2DFallback, setIs2DFallback] = useState<boolean>(false);
  const [showEmbedDemo, setShowEmbedDemo] = useState<boolean>(false);
  const [isDemoTourOpen, setIsDemoTourOpen] = useState<boolean>(false);

  const viewerRef = React.useRef<OceanViewerHandle>(null);

  // Responsive sidebar toggles
  const [leftPanelOpen, setLeftPanelOpen] = useState<boolean>(true);
  const [rightPanelOpen, setRightPanelOpen] = useState<boolean>(true);

  // Hotkey listener for Ctrl+K search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 1. Initial Metadata & Catalog Bootstrap + URL State Restoration
  useEffect(() => {
    let mounted = true;

    async function bootstrap() {
      try {
        setIsLoading(true);
        const [health, dsList, depthList, timeList, obsList, meta] = await Promise.all([
          ApiClient.getHealth().catch(() => ({ status: 'STANDALONE' })),
          ApiClient.getDatasets().catch(() => []),
          ApiClient.getDepths().catch(() => []),
          ApiClient.getTimes().catch(() => []),
          ApiClient.getObservations().catch(() => []),
          ApiClient.getMetadata().catch(() => null)
        ]);

        if (!mounted) return;

        setEngineStatus(health.status || 'ONLINE');
        setDatasets(dsList);
        setDepths(depthList);
        setTimes(timeList);
        setObservations(obsList);
        setServerMetadata(meta);

        // Phase 11: Restore State from URL query parameters if present
        const urlParams = UrlStateService.parse();
        const initialVar = urlParams.variable || 'temperature';
        const initialDepthIdx = urlParams.depthMeters !== undefined
          ? Math.max(0, depthList.findIndex((d) => d.depthMeters === urlParams.depthMeters))
          : 0;
        const initialTimeIdx = urlParams.timeIso
          ? Math.max(0, timeList.findIndex((t) => t.isoString === urlParams.timeIso))
          : 0;

        if (urlParams.variable || urlParams.depthMeters !== undefined || urlParams.timeIso) {
          setState((prev) => ({
            ...prev,
            selectedVariable: initialVar,
            selectedDepthIndex: initialDepthIdx !== -1 ? initialDepthIdx : 0,
            selectedTimeIndex: initialTimeIdx !== -1 ? initialTimeIdx : 0
          }));
        }

        const probeLat = urlParams.lat ?? 12.5;
        const probeLon = urlParams.lon ?? 66.2;
        const probeDepth = depthList[initialDepthIdx !== -1 ? initialDepthIdx : 0]?.depthMeters || 0;
        const probeTime = timeList[initialTimeIdx !== -1 ? initialTimeIdx : 0]?.isoString || '2026-08-20T00:00:00Z';

        if (urlParams.floatId) {
          selectFloat(urlParams.floatId);
        }

        probeCoordinate(probeLat, probeLon, probeDepth, initialVar, probeTime);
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
        state.layers.currents.visible
          ? ApiClient.getSlice({
              variable: 'current_u',
              depthMeters: depthObj.depthMeters,
              timeIso: timeObj.isoString,
              datasetId: state.selectedDatasetId
            }).catch(() => null)
          : Promise.resolve(null),
        state.layers.currents.visible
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
  }, [state.selectedVariable, state.selectedDepthIndex, state.selectedTimeIndex, state.selectedDatasetId, state.layers.currents.visible, depths, times]);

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

  const handleSearchResult = (result: SearchResult) => {
    if (result.lat !== undefined && result.lon !== undefined) {
      probeCoordinate(result.lat, result.lon);
      if (result.lat > 10 && result.lon < 75) {
        viewerRef.current?.flyTo('ARABIAN_SEA');
      } else if (result.lat > 10 && result.lon > 78) {
        viewerRef.current?.flyTo('BAY_OF_BENGAL');
      } else if (result.lat < 5) {
        viewerRef.current?.flyTo('EQUATORIAL_PROFILE');
      }
    }
    if (result.floatId) {
      selectFloat(result.floatId);
    }
    if (result.variableKey) {
      setState((prev) => ({ ...prev, selectedVariable: result.variableKey! }));
    }
  };

  // Phase 14: 3-Minute Jury Demo Flow Step Handler
  const handleDemoStep = useCallback((step: DemoTourStep) => {
    switch (step.id) {
      case 1: // Start over Indian Ocean
        viewerRef.current?.flyTo('ARABIAN_SEA');
        setState((prev) => ({ ...prev, selectedVariable: 'temperature', selectedDepthIndex: 0 }));
        break;
      case 2: // Sea Surface Temperature
        setState((prev) => ({ ...prev, selectedVariable: 'temperature', selectedDepthIndex: 0 }));
        setActivePalette('Thermal');
        break;
      case 3: // Scientific legend and demo data status
        // Data integrity banner is always visible
        break;
      case 4: // Move to 100m depth
        const d100 = depths.findIndex((d) => d.depthMeters === 100);
        if (d100 !== -1) {
          setState((prev) => ({ ...prev, selectedDepthIndex: d100 }));
        }
        break;
      case 5: // Play timeline
        setState((prev) => ({ ...prev, isPlayingTime: true }));
        break;
      case 6: // Enable currents
        setState((prev) => ({
          ...prev,
          isPlayingTime: false,
          layers: { ...prev.layers, currents: { ...prev.layers.currents, visible: true } }
        }));
        break;
      case 7: // Current particles animating
        break;
      case 8: // Enable Argo float network
        setState((prev) => ({
          ...prev,
          layers: { ...prev.layers, argoFloats: { ...prev.layers.argoFloats, visible: true } }
        }));
        break;
      case 9: // Select float & load profile
        if (observations.length > 0) {
          selectFloat(observations[0].id);
        }
        break;
      case 10: // Show profile
        // Telemetry inspector is open with active profile
        setRightPanelOpen(true);
        break;
      case 11: // Model vs Observation comparison
        triggerComparison();
        break;
      case 12: // Underwater mode
        setActiveComparison(null);
        viewerRef.current?.flyTo('EQUATORIAL_PROFILE');
        break;
      case 13: // Bathymetry / depth
        setState((prev) => ({
          ...prev,
          layers: { ...prev.layers, bathymetryMesh: { ...prev.layers.bathymetryMesh, visible: true } }
        }));
        break;
      case 14: // Probing coordinate
        probeCoordinate(12.5, 66.2);
        break;
      case 15: // Summary
        break;
    }
  }, [depths, observations, probeCoordinate]);

  // Memoized derived values — these are safe to depend on primitive indices + array refs
  const activeDepthObj = useMemo(
    () => depths[state.selectedDepthIndex] || { depthMeters: 0, label: '0m', id: '0', zone: 'EPIPELAGIC' },
    [depths, state.selectedDepthIndex]
  );
  const activeTimeObj = useMemo(
    () => times[state.selectedTimeIndex] || { isoString: '2026-08-20T00:00:00Z', label: '2026-08-20 00:00 UTC', epochMs: 0 },
    [times, state.selectedTimeIndex]
  );
  const activeDataset = useMemo(
    () => datasets.find((d) => d.id === state.selectedDatasetId) || {
      id: 'incois-demo-hindcast-01',
      title: 'INCOIS Indian Ocean Numerical Reanalysis',
      isDemo: true
    },
    [datasets, state.selectedDatasetId]
  );

  if (showEmbedDemo) {
    return <EmbedExampleHost onBackToWorkstation={() => setShowEmbedDemo(false)} />;
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        width: '100vw',
        background: 'var(--bg-deep)',
        overflow: 'hidden',
        filter: highContrast ? 'contrast(1.2) brightness(1.05)' : 'none'
      }}
    >
      
      {/* Header Bar */}
      <Header
        engineStatus={engineStatus}
        datasetName={activeDataset.title}
        isLive={false}
        isLoading={isLoading}
        onRefresh={fetchCurrentSlice}
        onOpenProvenance={() => setState((prev) => ({ ...prev, isProvenanceOpen: true, provenanceLayerId: null }))}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenShare={() => setIsShareOpen(true)}
        onOpenExport={() => setIsExportOpen(true)}
        onOpenAccessibility={() => setIsA11yOpen(true)}
        onOpenEmbedDemo={() => setShowEmbedDemo(true)}
        onOpenDemoTour={() => setIsDemoTourOpen(true)}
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
                activeVariable={state.selectedVariable}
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
                onSelectVariable={(v) => setState((prev) => ({ ...prev, selectedVariable: v }))}
                onOpenProvenance={(layerId) => setState((prev) => ({ ...prev, isProvenanceOpen: true, provenanceLayerId: layerId || null }))}
              />
            </>
          )}
        </aside>

        {/* CENTER: 3D Visualization Area + HUD Overlays */}
        <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          
          {/* Central Viewport: 3D Ocean or 2D Cartesian Fallback, wrapped in ErrorBoundary */}
          <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
            {is2DFallback ? (
              <Map2DFallback
                slice={activeSlice}
                variable={state.selectedVariable}
                depthMeters={activeDepthObj.depthMeters}
                timeIso={activeTimeObj.isoString}
                palette={activePalette}
                isReversed={isReversed}
                observations={observations}
                selectedFloatId={state.selectedObservationId}
                onProbeCoordinate={(lat, lon) => probeCoordinate(lat, lon)}
                onSelectFloat={selectFloat}
              />
            ) : (
              <ViewportErrorBoundary
                on2DFallback={() => setIs2DFallback(true)}
                onError={(err) => setErrorMessage(`3D viewport error: ${err.message}`)}
              >
                <OceanViewer
                  ref={viewerRef}
                  dataset={state.selectedDatasetId}
                  variable={state.selectedVariable}
                  depth={activeDepthObj.depthMeters}
                  time={activeTimeObj.isoString}
                  showCurrents={state.layers.currents.visible}
                  showArgo={state.layers.argoFloats.visible}
                  showBathymetry={state.layers.bathymetryMesh.visible}
                  layers={state.layers}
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
              </ViewportErrorBoundary>
            )}

            {/* Loading Overlay: shown during initial bootstrap only */}
            <LoadingOverlay
              isVisible={isLoading && !activeSlice}
              message={
                depths.length === 0
                  ? 'Connecting to INCOIS Data Engine...'
                  : 'Loading scientific field slice...'
              }
            />
          </div>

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
            <ErrorBoundary context="Telemetry Inspector">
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
            </ErrorBoundary>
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

      {/* Scientific Trust & Data Provenance Drawer (Phase 10) */}
      <ProvenanceDrawer
        isOpen={state.isProvenanceOpen}
        onClose={() => setState((prev) => ({ ...prev, isProvenanceOpen: false, provenanceLayerId: null }))}
        dataset={activeDataset as any}
        activeVariable={state.selectedVariable}
        activeDepthMeters={activeDepthObj.depthMeters}
        activeTimeIso={activeTimeObj.isoString}
        focusedLayerId={state.provenanceLayerId}
        serverMetadata={serverMetadata}
      />

      {/* Phase 11: Deterministic Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        observations={observations}
        onSelectResult={handleSearchResult}
      />

      {/* Phase 11: Share Visualization State Modal */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        state={state}
        activeDepthMeters={activeDepthObj.depthMeters}
        activeTimeIso={activeTimeObj.isoString}
      />

      {/* Phase 11: Export Data & Visuals Modal */}
      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        activeProfile={activeProfile}
        activeComparison={activeComparison}
        activeSlice={activeSlice}
      />

      {/* Phase 11: Accessibility & Visual Options Modal */}
      <AccessibilityModal
        isOpen={isA11yOpen}
        onClose={() => setIsA11yOpen(false)}
        highContrast={highContrast}
        onToggleHighContrast={() => setHighContrast(!highContrast)}
        activePalette={activePalette}
        onSelectPalette={(p) => setActivePalette(p)}
        is2DFallback={is2DFallback}
        onToggle2DFallback={() => setIs2DFallback(!is2DFallback)}
      />

      {/* Phase 14: Guided 3-Minute Jury Demo Flow Overlay */}
      {isDemoTourOpen && (
        <DemoTourOverlay
          onClose={() => setIsDemoTourOpen(false)}
          onStep={handleDemoStep}
        />
      )}
    </div>
  );
};

export default App;

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Observation, VariableKey } from '../types/contracts';
import { VARIABLE_REGISTRY } from '../types/variables';
import { Search, MapPin, Radio, Compass, Layers, Database, ArrowRight } from 'lucide-react';

export interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  category: 'REGION' | 'COORDINATE' | 'OBSERVATION' | 'VARIABLE' | 'DATASET';
  lat?: number;
  lon?: number;
  variableKey?: VariableKey;
  floatId?: string;
  datasetId?: string;
}

// Configured deterministic local regions for Indian Ocean basin
const CONFIGURED_REGIONS: { name: string; description: string; lat: number; lon: number }[] = [
  { name: 'Arabian Sea (Central Basin)', description: 'High-salinity, seasonal monsoon upwelling zone', lat: 15.0, lon: 65.0 },
  { name: 'Bay of Bengal (Northern Basin)', description: 'Low-salinity, freshwater lens from Ganges-Brahmaputra delta', lat: 18.5, lon: 88.5 },
  { name: 'Equatorial Indian Ocean', description: 'Wyrtki Jet dynamics & equatorial undercurrents', lat: 0.0, lon: 75.0 },
  { name: 'Laccadive Sea / Lakshadweep', description: 'Coral atoll chain west of Kerala coast', lat: 10.5, lon: 72.5 },
  { name: 'Andaman & Nicobar Basin', description: 'Marginal sea bordered by Andaman island arc & Sunda Trench', lat: 10.0, lon: 93.5 },
  { name: 'Somali Current Boundary', description: 'Intense western boundary current upwelling system', lat: 6.0, lon: 51.5 },
  { name: 'Gulf of Oman / Persian Gulf Outflow', description: 'Warm, high-density saline outflow corridor', lat: 24.0, lon: 59.0 },
  { name: 'Carlsberg Spreading Ridge', description: 'Central underwater tectonic ridge in Arabian Sea', lat: 7.0, lon: 60.0 },
  { name: 'Ninety East Ridge Basin', description: 'Linear 5,000 km north-south submarine volcanic ridge', lat: 0.0, lon: 89.0 },
  { name: 'Sri Lanka Coastal Dome', description: 'Cyclonic eddy circulation south of Dondra Head', lat: 6.0, lon: 81.0 }
];

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  observations: Observation[];
  onSelectResult: (result: SearchResult) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  observations,
  onSelectResult
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Parse potential coordinates: e.g. "12.5, 68.4" or "15N 70E"
  const parsedCoord = useMemo(() => {
    const q = query.trim();
    const match = q.match(/^(-?\d+(\.\d+)?)\s*[, ]\s*(-?\d+(\.\d+)?)$/);
    if (match) {
      const lat = parseFloat(match[1]);
      const lon = parseFloat(match[3]);
      if (lat >= -15 && lat <= 25 && lon >= 45 && lon <= 100) {
        return { lat, lon };
      }
    }
    return null;
  }, [query]);

  // Generate filtered matching results
  const results = useMemo<SearchResult[]>(() => {
    const trimmed = query.trim().toLowerCase();
    const list: SearchResult[] = [];

    // 1. Direct coordinate match if valid
    if (parsedCoord) {
      list.push({
        id: `coord-${parsedCoord.lat}-${parsedCoord.lon}`,
        title: `Coordinate [${parsedCoord.lat.toFixed(2)}°N, ${parsedCoord.lon.toFixed(2)}°E]`,
        subtitle: 'Navigate directly to geographic location in Indian Ocean basin',
        category: 'COORDINATE',
        lat: parsedCoord.lat,
        lon: parsedCoord.lon
      });
    }

    // 2. Regions
    for (const reg of CONFIGURED_REGIONS) {
      if (!trimmed || reg.name.toLowerCase().includes(trimmed) || reg.description.toLowerCase().includes(trimmed)) {
        list.push({
          id: `region-${reg.name}`,
          title: reg.name,
          subtitle: `${reg.description} (${reg.lat.toFixed(1)}°N, ${reg.lon.toFixed(1)}°E)`,
          category: 'REGION',
          lat: reg.lat,
          lon: reg.lon
        });
      }
    }

    // 3. Observations / Argo Float IDs
    for (const obs of observations) {
      if (!trimmed || obs.platformId.toLowerCase().includes(trimmed) || obs.id.toLowerCase().includes(trimmed)) {
        list.push({
          id: `obs-${obs.id}`,
          title: `Profiler ${obs.platformId}`,
          subtitle: `${obs.platform} @ ${obs.lat.toFixed(2)}°N, ${obs.lon.toFixed(2)}°E — Depth ${obs.depthMeters}m`,
          category: 'OBSERVATION',
          lat: obs.lat,
          lon: obs.lon,
          floatId: obs.id
        });
      }
    }

    // 4. Variables
    for (const [key, v] of Object.entries(VARIABLE_REGISTRY)) {
      if (!trimmed || v.name.toLowerCase().includes(trimmed) || key.includes(trimmed)) {
        list.push({
          id: `var-${key}`,
          title: v.name,
          subtitle: `Scientific field [${v.units}] — ${v.description}`,
          category: 'VARIABLE',
          variableKey: key as VariableKey
        });
      }
    }

    // 5. Datasets
    if (!trimmed || 'incois'.includes(trimmed) || 'reanalysis'.includes(trimmed) || 'hindcast'.includes(trimmed)) {
      list.push({
        id: 'ds-incois-demo',
        title: 'INCOIS Indian Ocean Numerical Reanalysis',
        subtitle: 'Deterministic 3D hydrodynamics hindcast dataset (Demo Mode)',
        category: 'DATASET',
        datasetId: 'incois-demo-hindcast-01'
      });
    }

    return list.slice(0, 10);
  }, [query, parsedCoord, observations]);

  // Keyboard navigation handler
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, results.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % Math.max(1, results.length));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      onSelectResult(results[selectedIndex]);
      onClose();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  if (!isOpen) return null;

  const getCategoryIcon = (cat: SearchResult['category']) => {
    switch (cat) {
      case 'REGION': return <Compass size={14} color="#38bdf8" />;
      case 'COORDINATE': return <MapPin size={14} color="#34d399" />;
      case 'OBSERVATION': return <Radio size={14} color="#f59e0b" />;
      case 'VARIABLE': return <Layers size={14} color="#ec4899" />;
      case 'DATASET': return <Database size={14} color="#818cf8" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-title"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(2, 6, 23, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 60,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingTop: '80px',
        animation: 'fadeIn 0.15s ease-out'
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '600px',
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
        {/* Search Input Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '14px 18px',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'rgba(15, 23, 42, 0.9)'
        }}>
          <Search size={18} color="#38bdf8" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search regions, coordinates (e.g. 15.0, 68.0), Argo floats, or variables..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            aria-label="Search oceanographic entities"
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--text-main)',
              fontSize: '13px',
              fontWeight: 500
            }}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}
            >
              ✕
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Close search"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '4px',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '4px 6px',
              fontSize: '10px',
              fontWeight: 600
            }}
          >
            ESC
          </button>
        </div>

        {/* Results List */}
        <div style={{ maxHeight: '380px', overflowY: 'auto', padding: '6px' }}>
          {results.length === 0 ? (
            <div style={{ padding: '30px', textAlign: 'center', color: 'var(--text-dim)', fontSize: '12px' }}>
              No matching Indian Ocean entities found. Try searching for "Arabian Sea", "ARGO", or enter coordinates like "12.0, 75.0".
            </div>
          ) : (
            results.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectResult(item);
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: isSelected ? 'rgba(56, 189, 248, 0.12)' : 'transparent',
                    border: isSelected ? '1px solid rgba(56, 189, 248, 0.25)' : '1px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.1s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <div style={{
                      width: 28,
                      height: 28,
                      borderRadius: '6px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {getCategoryIcon(item.category)}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-main)' }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '10px', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{
                      fontSize: '8.5px',
                      padding: '2px 5px',
                      borderRadius: '3px',
                      background: 'rgba(255,255,255,0.06)',
                      color: 'var(--text-dim)',
                      fontWeight: 700
                    }}>
                      {item.category}
                    </span>
                    {isSelected && <ArrowRight size={13} color="#38bdf8" />}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Search Footer info */}
        <div style={{
          padding: '8px 16px',
          background: 'rgba(15, 23, 42, 0.6)',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '10px',
          color: 'var(--text-dim)'
        }}>
          <span>Deterministic Local Search Index (Phase 11)</span>
          <span>Use ↑↓ to navigate, Enter to select</span>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;

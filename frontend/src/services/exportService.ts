/**
 * Scientific Data & Visualization Export Service
 * Supports CSV export of profile/tabular data, PNG chart export, and WebGL canvas snapshots.
 */

import { Profile, ComparisonResult, ScientificSlice } from '../types/contracts';

export class ExportService {
  /**
   * Exports in-situ observation profile or model comparison levels to CSV
   */
  static exportProfileToCSV(profile: Profile, comparison?: ComparisonResult | null): void {
    const headers = [
      'depth_meters',
      'temperature_celsius',
      'salinity_psu',
      'oxygen_umol_per_kg',
      'chlorophyll_mg_per_m3',
      'model_value',
      'difference',
      'provenance',
      'quality_flag'
    ];

    const rows = profile.levels.map((lvl) => {
      const compLevel = comparison?.levels.find((c) => c.depthMeters === lvl.depthMeters);
      return [
        lvl.depthMeters,
        lvl.temperature !== undefined ? lvl.temperature.toFixed(2) : '',
        lvl.salinity !== undefined ? lvl.salinity.toFixed(2) : '',
        lvl.oxygen !== undefined ? lvl.oxygen.toFixed(2) : '',
        lvl.chlorophyll !== undefined ? lvl.chlorophyll.toFixed(2) : '',
        compLevel?.modelValue !== null && compLevel?.modelValue !== undefined ? compLevel.modelValue.toFixed(2) : '',
        compLevel?.difference !== null && compLevel?.difference !== undefined ? compLevel.difference.toFixed(2) : '',
        'DEMONSTRATION_DATA',
        'QC_GOOD'
      ].join(',');
    });

    const csvContent = [
      `# OceanXplorer Profile Export: ${profile.platformId}`,
      `# Position: ${profile.lat.toFixed(2)}N, ${profile.lon.toFixed(2)}E`,
      `# Timestamp: ${profile.timestamp}`,
      `# Data Status: DEMONSTRATION DATA (Simulated)`,
      headers.join(','),
      ...rows
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `oceanxplorer_profile_${profile.platformId}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /**
   * Exports 2D spatial slice metadata & summary to CSV
   */
  static exportSliceSummaryToCSV(slice: ScientificSlice): void {
    const lines = [
      `# OceanXplorer Spatial Slice Summary: ${slice.datasetId}`,
      `# Variable: ${slice.variable}`,
      `# Depth: ${slice.depthMeters} m`,
      `# Time: ${slice.timeIso}`,
      `# Resolution: ${slice.resolution.rows}x${slice.resolution.cols}`,
      `# Observed Range: ${slice.minObserved} to ${slice.maxObserved}`,
      `# Data Status: DEMONSTRATION DATA`,
      'row_idx,col_idx,approx_lat,approx_lon,value'
    ];

    const latStep = (slice.bounds.maxLat - slice.bounds.minLat) / (slice.resolution.rows - 1);
    const lonStep = (slice.bounds.maxLon - slice.bounds.minLon) / (slice.resolution.cols - 1);

    for (let r = 0; r < slice.resolution.rows; r += 2) {
      const lat = slice.bounds.maxLat - r * latStep;
      for (let c = 0; c < slice.resolution.cols; c += 2) {
        const lon = slice.bounds.minLon + c * lonStep;
        const val = slice.values[r]?.[c];
        lines.push(`${r},${c},${lat.toFixed(2)},${lon.toFixed(2)},${val !== null && val !== undefined ? val.toFixed(2) : 'LAND_OR_MISSING'}`);
      }
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `oceanxplorer_slice_${slice.variable}_${slice.depthMeters}m.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /**
   * Captures the active WebGL canvas viewport as a high-resolution PNG image
   */
  static captureViewportScreenshot(): boolean {
    const canvas = document.querySelector('canvas') as HTMLCanvasElement | null;
    if (!canvas) return false;

    try {
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      link.setAttribute('href', dataUrl);
      link.setAttribute('download', `oceanxplorer_snapshot_${timestamp}.png`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Exports an SVG element (e.g. profile chart or depth ruler) to PNG
   */
  static exportSvgToPng(svgElement: SVGSVGElement, filename: string): void {
    const svgString = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = svgElement.clientWidth * 2 || 600;
      canvas.height = svgElement.clientHeight * 2 || 400;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.setAttribute('href', pngUrl);
        link.setAttribute('download', `${filename}.png`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      URL.revokeObjectURL(url);
    };

    img.src = url;
  }
}

import { VariableKey, VariableMetadata } from './contracts';

export const VARIABLE_REGISTRY: Record<VariableKey, VariableMetadata> = {
  temperature: {
    id: 'temperature',
    name: 'Sea Water Temperature',
    standardName: 'sea_water_temperature',
    units: '°C',
    minVal: 4.0,
    maxVal: 32.0,
    colorPalette: 'thermal', // cool-to-warm ocean thermal gradient
    description: 'Potential temperature of seawater at specified depth level.',
    isAvailable: true,
    provenance: 'DEMONSTRATION_DATA',
  },
  salinity: {
    id: 'salinity',
    name: 'Practical Salinity',
    standardName: 'sea_water_practical_salinity',
    units: 'PSU',
    minVal: 32.0,
    maxVal: 37.0,
    colorPalette: 'haline', // salinity halocline spectrum
    description: 'Practical salinity measured on the PSS-78 scale across Arabian Sea and Bay of Bengal.',
    isAvailable: true,
    provenance: 'DEMONSTRATION_DATA',
  },
  current_u: {
    id: 'current_u',
    name: 'Zonal Velocity (Eastward)',
    standardName: 'eastward_sea_water_velocity',
    units: 'm/s',
    minVal: -1.5,
    maxVal: 1.5,
    colorPalette: 'diverging_velocity',
    description: 'East-West zonal horizontal current velocity component.',
    isAvailable: true,
    provenance: 'DEMONSTRATION_DATA',
  },
  current_v: {
    id: 'current_v',
    name: 'Meridional Velocity (Northward)',
    standardName: 'northward_sea_water_velocity',
    units: 'm/s',
    minVal: -1.5,
    maxVal: 1.5,
    colorPalette: 'diverging_velocity',
    description: 'North-South meridional horizontal current velocity component.',
    isAvailable: true,
    provenance: 'DEMONSTRATION_DATA',
  },
  chlorophyll: {
    id: 'chlorophyll',
    name: 'Chlorophyll-a Concentration',
    standardName: 'mass_concentration_of_chlorophyll_a_in_sea_water',
    units: 'mg/m³',
    minVal: 0.01,
    maxVal: 10.0,
    colorPalette: 'algae_chlorophyll',
    description: 'Upper euphotic zone phytoplankton proxy from bio-optical sensors.',
    isAvailable: false, // Explicitly marked unavailable initially as per spec
    provenance: 'DEMONSTRATION_DATA',
  },
  oxygen: {
    id: 'oxygen',
    name: 'Dissolved Oxygen',
    standardName: 'volume_fraction_of_oxygen_in_sea_water',
    units: 'μmol/kg',
    minVal: 10.0,
    maxVal: 260.0,
    colorPalette: 'oxygen_gradient',
    description: 'Dissolved oxygen highlighting Oxygen Minimum Zones (OMZ) in the northern Indian Ocean.',
    isAvailable: false, // Explicitly marked unavailable initially as per spec
    provenance: 'DEMONSTRATION_DATA',
  },
};

export const AVAILABLE_VARIABLES = (Object.keys(VARIABLE_REGISTRY) as VariableKey[])
  .filter((key) => VARIABLE_REGISTRY[key].isAvailable);

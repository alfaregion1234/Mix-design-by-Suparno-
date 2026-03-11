// ─── Concrete Mix Design Types ───────────────────────────────────────────────

export interface AggregateMaterial {
  name: string;
  specificGravity: number;
  moisture: number;      // %
  absorption: number;    // %
  mixPercent: number;     // %
}

export interface MixParameters {
  cement: number;         // kg
  wcRatio: number;        // W/C ratio
  saRatio: number;        // S/A ratio (0–1)
  admixDosage: number;    // % of cement
  admixDensity: number;   // kg/L
  productionVolume: number; // m³
}

export interface MaterialResult {
  label: string;
  ssd: number;
  actual: number;
  production: number;
  unit: string;
}

export interface AggregateDetail {
  name: string;
  ssd: number;
  actual: number;
  production: number;
  mixPercent: number;
  moisture: number;
  absorption: number;
}

export interface MixResults {
  materials: MaterialResult[];
  sandDetails: AggregateDetail[];
  stoneDetails: AggregateDetail[];
  totalSSD: number;
  totalActual: number;
  totalProduction: number;
  waterSSD: number;
  waterActual: number;
}

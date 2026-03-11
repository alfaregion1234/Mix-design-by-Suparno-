// ─── Concrete Mix Design Calculation Engine ──────────────────────────────────
//
// Implements SSD → Actual → Production calculation pipeline
// following standard concrete technology practice.

import type { AggregateMaterial, MixParameters, MixResults, AggregateDetail, MaterialResult } from './types';

const TOTAL_AGGREGATE_ASSUMPTION = 1900; // kg/m³

/**
 * Calculates the full concrete mix design from input parameters.
 */
export function calculateMixDesign(
  params: MixParameters,
  sands: [AggregateMaterial, AggregateMaterial],
  stones: [AggregateMaterial, AggregateMaterial]
): MixResults {
  const { cement, wcRatio, saRatio, admixDosage, admixDensity, productionVolume } = params;

  // ── Water ──────────────────────────────────────────────────────────────────
  const waterSSD = cement * wcRatio;

  // ── SSD Aggregates ─────────────────────────────────────────────────────────
  const totalSandSSD = TOTAL_AGGREGATE_ASSUMPTION * saRatio;
  const totalStoneSSD = TOTAL_AGGREGATE_ASSUMPTION * (1 - saRatio);

  // ── Individual SSD by mix percentage ───────────────────────────────────────
  const sand1SSD = totalSandSSD * (sands[0].mixPercent / 100);
  const sand2SSD = totalSandSSD * (sands[1].mixPercent / 100);
  const stone1SSD = totalStoneSSD * (stones[0].mixPercent / 100);
  const stone2SSD = totalStoneSSD * (stones[1].mixPercent / 100);

  // ── Actual = SSD × (1 + moisture% - absorption%) ──────────────────────────
  const toActual = (ssd: number, mat: AggregateMaterial): number =>
    ssd * (1 + (mat.moisture - mat.absorption) / 100);

  const sand1Actual = toActual(sand1SSD, sands[0]);
  const sand2Actual = toActual(sand2SSD, sands[1]);
  const stone1Actual = toActual(stone1SSD, stones[0]);
  const stone2Actual = toActual(stone2SSD, stones[1]);

  const totalSandActual = sand1Actual + sand2Actual;
  const totalStoneActual = stone1Actual + stone2Actual;

  // ── Water correction ──────────────────────────────────────────────────────
  const sandWaterCorrection =
    sand1SSD * ((sands[0].moisture - sands[0].absorption) / 100) +
    sand2SSD * ((sands[1].moisture - sands[1].absorption) / 100);

  const stoneWaterCorrection =
    stone1SSD * ((stones[0].moisture - stones[0].absorption) / 100) +
    stone2SSD * ((stones[1].moisture - stones[1].absorption) / 100);

  const totalWaterCorrection = sandWaterCorrection + stoneWaterCorrection;
  const waterActual = waterSSD - totalWaterCorrection;

  // ── Admixture ──────────────────────────────────────────────────────────────
  const admixKg = cement * (admixDosage / 100);
  const admixLiter = admixDensity > 0 ? admixKg / admixDensity : 0;

  // ── Totals ─────────────────────────────────────────────────────────────────
  const totalSSD = cement + waterSSD + totalSandSSD + totalStoneSSD + admixKg;
  const totalActual = cement + waterActual + totalSandActual + totalStoneActual + admixKg;
  const totalProduction = totalActual * productionVolume;

  // ── Sand details ───────────────────────────────────────────────────────────
  const sandDetails: AggregateDetail[] = [
    {
      name: sands[0].name || 'Pasir 1',
      ssd: sand1SSD,
      actual: sand1Actual,
      production: sand1Actual * productionVolume,
      mixPercent: sands[0].mixPercent,
      moisture: sands[0].moisture,
      absorption: sands[0].absorption,
    },
    {
      name: sands[1].name || 'Pasir 2',
      ssd: sand2SSD,
      actual: sand2Actual,
      production: sand2Actual * productionVolume,
      mixPercent: sands[1].mixPercent,
      moisture: sands[1].moisture,
      absorption: sands[1].absorption,
    },
  ];

  // ── Stone details ──────────────────────────────────────────────────────────
  const stoneDetails: AggregateDetail[] = [
    {
      name: stones[0].name || 'Batu 1',
      ssd: stone1SSD,
      actual: stone1Actual,
      production: stone1Actual * productionVolume,
      mixPercent: stones[0].mixPercent,
      moisture: stones[0].moisture,
      absorption: stones[0].absorption,
    },
    {
      name: stones[1].name || 'Batu 2',
      ssd: stone2SSD,
      actual: stone2Actual,
      production: stone2Actual * productionVolume,
      mixPercent: stones[1].mixPercent,
      moisture: stones[1].moisture,
      absorption: stones[1].absorption,
    },
  ];

  // ── Materials table ────────────────────────────────────────────────────────
  const materials: MaterialResult[] = [
    { label: 'Semen',          ssd: cement,        actual: cement,          production: cement * productionVolume,          unit: 'kg' },
    { label: 'Air',            ssd: waterSSD,      actual: waterActual,     production: waterActual * productionVolume,     unit: 'kg' },
    { label: 'Total Pasir',    ssd: totalSandSSD,  actual: totalSandActual, production: totalSandActual * productionVolume, unit: 'kg' },
    { label: 'Total Batu',     ssd: totalStoneSSD, actual: totalStoneActual,production: totalStoneActual * productionVolume,unit: 'kg' },
    { label: 'Admixture',      ssd: admixKg,       actual: admixKg,         production: admixKg * productionVolume,         unit: 'kg' },
    { label: 'Admixture (Vol)',ssd: admixLiter,    actual: admixLiter,      production: admixLiter * productionVolume,      unit: 'L'  },
  ];

  return {
    materials,
    sandDetails,
    stoneDetails,
    totalSSD,
    totalActual,
    totalProduction,
    waterSSD,
    waterActual,
  };
}

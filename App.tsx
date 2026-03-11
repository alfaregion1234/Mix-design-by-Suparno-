// ─── Concrete Mix Design Calculator ──────────────────────────────────────────
//
// Professional Job Mix Formula application for concrete batching plants.
// Calculates SSD → Actual → Production mix designs with live recalculation.
// Dibuat oleh Suparno

import { useState, useMemo } from 'react';
import type { MixParameters, AggregateMaterial } from './types';
import { calculateMixDesign } from './calculations';
import ParametersPanel from './components/ParametersPanel';
import MaterialPanel from './components/MaterialPanel';
import ResultsTable from './components/ResultsTable';
import AggregateBreakdown from './components/AggregateBreakdown';
import ContentSection from './components/ContentSection';

// ── Default Values ───────────────────────────────────────────────────────────

const defaultParams: MixParameters = {
  cement: 400,
  wcRatio: 0.45,
  saRatio: 0.42,
  admixDosage: 1.2,
  admixDensity: 1.07,
  productionVolume: 8,
};

const defaultSands: [AggregateMaterial, AggregateMaterial] = [
  { name: 'Pasir Cuci', specificGravity: 2.65, moisture: 5.5, absorption: 1.2, mixPercent: 60 },
  { name: 'Pasir Crushing', specificGravity: 2.60, moisture: 3.8, absorption: 1.5, mixPercent: 40 },
];

const defaultStones: [AggregateMaterial, AggregateMaterial] = [
  { name: 'Batu 20mm', specificGravity: 2.70, moisture: 0.8, absorption: 0.9, mixPercent: 55 },
  { name: 'Batu 10mm', specificGravity: 2.68, moisture: 0.5, absorption: 1.0, mixPercent: 45 },
];

// ── Application ──────────────────────────────────────────────────────────────

export default function App() {
  const [params, setParams] = useState<MixParameters>(defaultParams);
  const [sands, setSands] = useState<[AggregateMaterial, AggregateMaterial]>(defaultSands);
  const [stones, setStones] = useState<[AggregateMaterial, AggregateMaterial]>(defaultStones);

  // Live recalculation on every state change
  const results = useMemo(
    () => calculateMixDesign(params, sands, stones),
    [params, sands, stones]
  );

  const calculatedWater = params.cement * params.wcRatio;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Background subtle pattern */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 -z-10" />

      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo icon */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-100 tracking-tight">
                Concrete Mix Design <span className="text-cyan-400">by Suparno</span>
              </h1>
              <p className="text-xs text-slate-500 font-medium tracking-wide">
                Job Mix Formula Calculator
              </p>
            </div>
          </div>

          {/* Status badges */}
          <div className="hidden sm:flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-900/20 border border-cyan-800/30">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-xs font-medium text-cyan-400">Hitung Otomatis</span>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/40">
              <span className="text-xs font-mono text-slate-400">
                Vol: <span className="text-emerald-400 font-bold">{params.productionVolume}</span> m³
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Summary Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <SummaryCard
            label="Total SSD"
            value={results.totalSSD}
            unit="kg/m³"
            color="cyan"
          />
          <SummaryCard
            label="Total Aktual"
            value={results.totalActual}
            unit="kg/m³"
            color="amber"
          />
          <SummaryCard
            label="Air (Aktual)"
            value={results.waterActual}
            unit="kg/m³"
            color="blue"
          />
          <SummaryCard
            label="Total Produksi"
            value={results.totalProduction}
            unit="kg"
            color="emerald"
          />
        </div>

        {/* Parameters Panel */}
        <ParametersPanel
          params={params}
          onChange={setParams}
          calculatedWater={calculatedWater}
        />

        {/* Aggregate Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MaterialPanel
            title="Sumber Pasir"
            color="amber"
            materials={sands}
            onChange={setSands}
          />
          <MaterialPanel
            title="Sumber Batu"
            color="emerald"
            materials={stones}
            onChange={setStones}
          />
        </div>

        {/* Results Table */}
        <ResultsTable results={results} />

        {/* Aggregate Breakdown Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AggregateBreakdown
            title="Pasir"
            details={results.sandDetails}
            color="amber"
          />
          <AggregateBreakdown
            title="Batu"
            details={results.stoneDetails}
            color="emerald"
          />
        </div>

        {/* Mix Ratio Footer */}
        <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-slate-400" />
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
              Rasio Desain &amp; Catatan
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <RatioCard label="Rasio W/C" value={params.wcRatio.toFixed(2)} />
            <RatioCard label="Rasio S/A" value={params.saRatio.toFixed(2)} />
            <RatioCard
              label="Faktor Semen"
              value={`${params.cement} kg`}
            />
            <RatioCard
              label="Asumsi Agregat"
              value="1900 kg/m³"
            />
          </div>
          <p className="text-xs text-slate-600 mt-4 text-center">
            Air dikoreksi berdasarkan free moisture agregat. Aktual = SSD × (1 + MC% − Abs%).
            Total agregat diasumsikan 1900 kg/m³ sesuai standar praktik.
          </p>
        </div>

        {/* Konten Edukatif */}
        <ContentSection />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/60 mt-8">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-400">
            Dibuat oleh{' '}
            <span className="text-cyan-400 font-bold">Suparno</span>
          </p>
          <p className="text-xs text-slate-600">
            Concrete Mix Design Calculator • Job Mix Formula Tool • For Engineering Use
          </p>
        </div>
      </footer>
    </div>
  );
}

// ── Summary Card ─────────────────────────────────────────────────────────────

function SummaryCard({
  label,
  value,
  unit,
  color,
}: {
  label: string;
  value: number;
  unit: string;
  color: 'cyan' | 'amber' | 'blue' | 'emerald';
}) {
  const colorMap = {
    cyan: 'from-cyan-500/10 to-cyan-500/5 border-cyan-700/30 text-cyan-300',
    amber: 'from-amber-500/10 to-amber-500/5 border-amber-700/30 text-amber-300',
    blue: 'from-blue-500/10 to-blue-500/5 border-blue-700/30 text-blue-300',
    emerald: 'from-emerald-500/10 to-emerald-500/5 border-emerald-700/30 text-emerald-300',
  };

  const textColors = {
    cyan: 'text-cyan-300',
    amber: 'text-amber-300',
    blue: 'text-blue-300',
    emerald: 'text-emerald-300',
  };

  const display = isNaN(value) || !isFinite(value) ? '—' : value.toFixed(0);

  return (
    <div className={`bg-gradient-to-br ${colorMap[color]} border rounded-xl px-4 py-3`}>
      <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-xl font-mono font-bold ${textColors[color]}`}>
        {display}
        <span className="text-xs text-slate-500 ml-1.5 font-normal">{unit}</span>
      </p>
    </div>
  );
}

// ── Ratio Card ───────────────────────────────────────────────────────────────

function RatioCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-slate-900/50 rounded-xl px-3 py-3 border border-slate-700/30">
      <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">{label}</p>
      <p className="text-sm font-mono font-bold text-slate-300">{value}</p>
    </div>
  );
}

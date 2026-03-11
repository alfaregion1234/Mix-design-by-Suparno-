// ─── Mix Design Results Table ────────────────────────────────────────────────

import type { MixResults } from '../types';

interface Props {
  results: MixResults;
}

const fmt = (n: number, decimals = 1): string => {
  if (isNaN(n) || !isFinite(n)) return '—';
  return n.toFixed(decimals);
};

export default function ResultsTable({ results }: Props) {
  return (
    <div className="bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5 shadow-xl">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
        <h2 className="text-base font-semibold text-slate-200 tracking-wide uppercase">
          Hasil Mix Design
        </h2>
      </div>

      {/* Main Results Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-700/50">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-900/80">
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-700/50">
                Material
              </th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-cyan-400 uppercase tracking-wider border-b border-slate-700/50">
                SSD (kg/m³)
              </th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-amber-400 uppercase tracking-wider border-b border-slate-700/50">
                Aktual (kg/m³)
              </th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-emerald-400 uppercase tracking-wider border-b border-slate-700/50">
                Produksi
              </th>
              <th className="text-center px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-700/50">
                Satuan
              </th>
            </tr>
          </thead>
          <tbody>
            {results.materials.map((mat, i) => (
              <tr
                key={mat.label}
                className={`
                  transition-colors duration-150
                  ${i % 2 === 0 ? 'bg-slate-800/30' : 'bg-slate-900/20'}
                  hover:bg-slate-700/30
                  ${mat.label === 'Semen' ? 'border-l-2 border-l-slate-400' : ''}
                  ${mat.label === 'Air' ? 'border-l-2 border-l-blue-500' : ''}
                  ${mat.label === 'Total Pasir' ? 'border-l-2 border-l-amber-500' : ''}
                  ${mat.label === 'Total Batu' ? 'border-l-2 border-l-emerald-500' : ''}
                  ${mat.label === 'Admixture' ? 'border-l-2 border-l-purple-500' : ''}
                  ${mat.label === 'Admixture (Vol)' ? 'border-l-2 border-l-purple-400' : ''}
                `}
              >
                <td className="px-4 py-3 font-medium text-slate-200">{mat.label}</td>
                <td className="px-4 py-3 text-right font-mono text-cyan-300">{fmt(mat.ssd)}</td>
                <td className="px-4 py-3 text-right font-mono text-amber-300">{fmt(mat.actual)}</td>
                <td className="px-4 py-3 text-right font-mono text-emerald-300">{fmt(mat.production)}</td>
                <td className="px-3 py-3 text-center text-slate-500 text-xs">{mat.unit}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-900/80 border-t-2 border-cyan-700/40">
              <td className="px-4 py-3 font-bold text-slate-100 uppercase text-xs tracking-wider">
                Total Beton
              </td>
              <td className="px-4 py-3 text-right font-mono font-bold text-cyan-200 text-base">
                {fmt(results.totalSSD, 0)}
              </td>
              <td className="px-4 py-3 text-right font-mono font-bold text-amber-200 text-base">
                {fmt(results.totalActual, 0)}
              </td>
              <td className="px-4 py-3 text-right font-mono font-bold text-emerald-200 text-base">
                {fmt(results.totalProduction, 0)}
              </td>
              <td className="px-3 py-3 text-center text-slate-500 text-xs">kg</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

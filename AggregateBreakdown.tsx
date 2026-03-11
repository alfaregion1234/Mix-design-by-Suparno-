// ─── Aggregate Breakdown Sub-Table ───────────────────────────────────────────

import type { AggregateDetail } from '../types';

interface Props {
  title: string;
  details: AggregateDetail[];
  color: 'amber' | 'emerald';
}

const fmt = (n: number): string => {
  if (isNaN(n) || !isFinite(n)) return '—';
  return n.toFixed(1);
};

const colorStyles = {
  amber: {
    dot: 'bg-amber-400',
    header: 'text-amber-400',
    ssd: 'text-cyan-300',
    actual: 'text-amber-300',
    prod: 'text-emerald-300',
    total: 'border-amber-700/40',
  },
  emerald: {
    dot: 'bg-emerald-400',
    header: 'text-emerald-400',
    ssd: 'text-cyan-300',
    actual: 'text-amber-300',
    prod: 'text-emerald-300',
    total: 'border-emerald-700/40',
  },
};

export default function AggregateBreakdown({ title, details, color }: Props) {
  const c = colorStyles[color];

  const totalSSD = details.reduce((s, d) => s + d.ssd, 0);
  const totalActual = details.reduce((s, d) => s + d.actual, 0);
  const totalProd = details.reduce((s, d) => s + d.production, 0);

  return (
    <div className="bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5 shadow-xl">
      <div className="flex items-center gap-2 mb-4">
        <div className={`w-2 h-2 rounded-full ${c.dot}`} />
        <h3 className={`text-sm font-semibold ${c.header} uppercase tracking-wider`}>
          Rincian {title}
        </h3>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-700/50">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-900/80">
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Sumber
              </th>
              <th className="text-right px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase">
                Mix %
              </th>
              <th className="text-right px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase">
                MC %
              </th>
              <th className="text-right px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase">
                Abs %
              </th>
              <th className="text-right px-3 py-2.5 text-xs font-semibold text-cyan-400/80 uppercase">
                SSD
              </th>
              <th className="text-right px-3 py-2.5 text-xs font-semibold text-amber-400/80 uppercase">
                Aktual
              </th>
              <th className="text-right px-3 py-2.5 text-xs font-semibold text-emerald-400/80 uppercase">
                Prod.
              </th>
            </tr>
          </thead>
          <tbody>
            {details.map((d, i) => (
              <tr
                key={i}
                className={`${i % 2 === 0 ? 'bg-slate-800/30' : 'bg-slate-900/20'} hover:bg-slate-700/30 transition-colors`}
              >
                <td className="px-4 py-2.5 font-medium text-slate-200 text-xs">{d.name}</td>
                <td className="px-3 py-2.5 text-right font-mono text-slate-300 text-xs">{d.mixPercent}%</td>
                <td className="px-3 py-2.5 text-right font-mono text-slate-400 text-xs">{d.moisture}%</td>
                <td className="px-3 py-2.5 text-right font-mono text-slate-400 text-xs">{d.absorption}%</td>
                <td className={`px-3 py-2.5 text-right font-mono ${c.ssd} text-xs`}>{fmt(d.ssd)}</td>
                <td className={`px-3 py-2.5 text-right font-mono ${c.actual} text-xs`}>{fmt(d.actual)}</td>
                <td className={`px-3 py-2.5 text-right font-mono ${c.prod} text-xs`}>{fmt(d.production)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className={`bg-slate-900/60 border-t-2 ${c.total}`}>
              <td className="px-4 py-2.5 font-bold text-slate-300 text-xs uppercase" colSpan={4}>
                Total
              </td>
              <td className={`px-3 py-2.5 text-right font-mono font-bold ${c.ssd} text-xs`}>{fmt(totalSSD)}</td>
              <td className={`px-3 py-2.5 text-right font-mono font-bold ${c.actual} text-xs`}>{fmt(totalActual)}</td>
              <td className={`px-3 py-2.5 text-right font-mono font-bold ${c.prod} text-xs`}>{fmt(totalProd)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

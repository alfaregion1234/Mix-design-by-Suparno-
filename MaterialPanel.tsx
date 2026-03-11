// ─── Aggregate Material Panel (Sand or Stone) ───────────────────────────────

import type { AggregateMaterial } from '../types';
import InputField from './InputField';

interface Props {
  title: string;
  color: 'amber' | 'emerald';
  materials: [AggregateMaterial, AggregateMaterial];
  onChange: (materials: [AggregateMaterial, AggregateMaterial]) => void;
}

const colorMap = {
  amber: {
    dot: 'bg-amber-400',
    heading: 'text-slate-200',
    subcard: 'border-amber-700/20',
    name: 'text-amber-300',
    badge: 'bg-amber-900/30 text-amber-400 border-amber-700/40',
  },
  emerald: {
    dot: 'bg-emerald-400',
    heading: 'text-slate-200',
    subcard: 'border-emerald-700/20',
    name: 'text-emerald-300',
    badge: 'bg-emerald-900/30 text-emerald-400 border-emerald-700/40',
  },
};

export default function MaterialPanel({ title, color, materials, onChange }: Props) {
  const c = colorMap[color];

  const updateMaterial = (index: 0 | 1, field: keyof AggregateMaterial, raw: string) => {
    const updated = [...materials] as [AggregateMaterial, AggregateMaterial];

    if (field === 'name') {
      updated[index] = { ...updated[index], name: raw };
    } else {
      const val = parseFloat(raw);
      updated[index] = { ...updated[index], [field]: isNaN(val) ? 0 : val };

      // Auto-balance mix percentages
      if (field === 'mixPercent') {
        const clamped = Math.max(0, Math.min(100, isNaN(val) ? 0 : val));
        updated[index] = { ...updated[index], mixPercent: clamped };
        const otherIndex = index === 0 ? 1 : 0;
        updated[otherIndex] = { ...updated[otherIndex], mixPercent: 100 - clamped };
      }
    }

    onChange(updated);
  };

  return (
    <div className="bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5 shadow-xl">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <div className={`w-2 h-2 rounded-full ${c.dot}`} />
        <h2 className={`text-base font-semibold ${c.heading} tracking-wide uppercase`}>
          {title}
        </h2>
        <span className={`ml-auto text-xs font-mono px-2 py-0.5 rounded border ${c.badge}`}>
          2 Sumber
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {materials.map((mat, idx) => (
          <div
            key={idx}
            className={`bg-slate-900/50 border ${c.subcard} rounded-xl p-4 space-y-3`}
          >
            {/* Source name input */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                Nama Sumber
              </label>
              <input
                type="text"
                value={mat.name}
                onChange={(e) => updateMaterial(idx as 0 | 1, 'name', e.target.value)}
                className={`w-full px-3 py-2 rounded-lg text-sm font-semibold
                  bg-slate-800 border border-slate-600/50 ${c.name}
                  focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30
                  transition-all duration-200 outline-none`}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <InputField
                label="BJ (Sp.Grav)"
                value={mat.specificGravity}
                onChange={(v) => updateMaterial(idx as 0 | 1, 'specificGravity', v)}
                step="0.01"
                min="0"
              />
              <InputField
                label="Mix %"
                value={mat.mixPercent}
                onChange={(v) => updateMaterial(idx as 0 | 1, 'mixPercent', v)}
                unit="%"
                min="0"
                max="100"
                highlight
              />
              <InputField
                label="Kadar Air"
                value={mat.moisture}
                onChange={(v) => updateMaterial(idx as 0 | 1, 'moisture', v)}
                unit="%"
                step="0.1"
                min="0"
              />
              <InputField
                label="Absorpsi"
                value={mat.absorption}
                onChange={(v) => updateMaterial(idx as 0 | 1, 'absorption', v)}
                unit="%"
                step="0.1"
                min="0"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

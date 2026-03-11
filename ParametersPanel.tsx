// ─── Concrete Parameters Panel ───────────────────────────────────────────────

import type { MixParameters } from '../types';
import InputField from './InputField';

interface Props {
  params: MixParameters;
  onChange: (params: MixParameters) => void;
  calculatedWater: number;
}

export default function ParametersPanel({ params, onChange, calculatedWater }: Props) {
  const update = (field: keyof MixParameters, raw: string) => {
    const val = parseFloat(raw);
    onChange({ ...params, [field]: isNaN(val) ? 0 : val });
  };

  return (
    <div className="bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5 shadow-xl">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        <h2 className="text-base font-semibold text-slate-200 tracking-wide uppercase">
          Parameter Campuran
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <InputField
          label="Semen"
          value={params.cement}
          onChange={(v) => update('cement', v)}
          unit="kg"
          min="0"
        />
        <InputField
          label="Rasio W/C"
          value={params.wcRatio}
          onChange={(v) => update('wcRatio', v)}
          unit=""
          step="0.01"
          min="0"
          max="1"
        />
        <InputField
          label="Rasio S/A"
          value={params.saRatio}
          onChange={(v) => update('saRatio', v)}
          unit=""
          step="0.01"
          min="0"
          max="1"
        />
        <InputField
          label="Dosis Admix"
          value={params.admixDosage}
          onChange={(v) => update('admixDosage', v)}
          unit="%"
          step="0.01"
          min="0"
        />
        <InputField
          label="Densitas Admix"
          value={params.admixDensity}
          onChange={(v) => update('admixDensity', v)}
          unit="kg/L"
          step="0.01"
          min="0"
        />
        <InputField
          label="Vol. Produksi"
          value={params.productionVolume}
          onChange={(v) => update('productionVolume', v)}
          unit="m³"
          min="0"
        />
      </div>

      {/* Calculated Water Display */}
      <div className="mt-4 pt-4 border-t border-slate-700/50">
        <div className="flex items-center justify-between bg-cyan-900/20 border border-cyan-700/30 rounded-xl px-4 py-3">
          <div>
            <span className="text-xs text-cyan-400 uppercase tracking-wider font-medium">
              Air Terhitung (SSD)
            </span>
            <p className="text-lg font-mono font-bold text-cyan-300 mt-0.5">
              {calculatedWater.toFixed(1)} <span className="text-sm text-cyan-500">kg</span>
            </p>
          </div>
          <div className="text-xs text-slate-500 font-mono bg-slate-800 rounded-lg px-3 py-1.5">
            = Semen × W/C
          </div>
        </div>
      </div>
    </div>
  );
}

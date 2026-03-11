// ─── Reusable Input Field Component ──────────────────────────────────────────

interface InputFieldProps {
  label: string;
  value: number | string;
  onChange: (value: string) => void;
  unit?: string;
  step?: string;
  min?: string;
  max?: string;
  disabled?: boolean;
  type?: string;
  highlight?: boolean;
}

export default function InputField({
  label,
  value,
  onChange,
  unit,
  step = 'any',
  min,
  max,
  disabled = false,
  type = 'number',
  highlight = false,
}: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          step={step}
          min={min}
          max={max}
          disabled={disabled}
          className={`
            w-full px-3 py-2 rounded-lg text-sm font-mono
            border transition-all duration-200 outline-none
            ${disabled
              ? 'bg-slate-800/50 border-slate-700/50 text-slate-500 cursor-not-allowed'
              : highlight
                ? 'bg-amber-900/20 border-amber-600/50 text-amber-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30'
                : 'bg-slate-800 border-slate-600/50 text-slate-100 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30'
            }
          `}
        />
        {unit && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-medium pointer-events-none">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}

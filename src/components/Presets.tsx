interface PresetsProps {
  onSelect: (value: number) => void
}

const presetValues = [
  { label: 'Slow', value: 0.5 },
  { label: 'Medium', value: 1 },
  { label: 'Fast', value: 3 },
]

const Presets = ({ onSelect }: PresetsProps) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="mb-3 text-sm font-semibold text-slate-800">Presets</p>
      <div className="flex flex-wrap gap-2">
        {presetValues.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => onSelect(preset.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-100"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </section>
  )
}

export default Presets
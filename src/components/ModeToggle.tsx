export type Mode = 'learning' | 'calculator'

interface ModeToggleProps {
  mode: Mode
  onChange: (mode: Mode) => void
}

const ModeToggle = ({ mode, onChange }: ModeToggleProps) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="mb-3 text-sm font-semibold text-slate-800">Mode</p>
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => onChange('learning')}
          className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
            mode === 'learning' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-200'
          }`}
        >
          Learning
        </button>
        <button
          type="button"
          onClick={() => onChange('calculator')}
          className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
            mode === 'calculator' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-200'
          }`}
        >
          Calculator
        </button>
      </div>
    </section>
  )
}

export default ModeToggle
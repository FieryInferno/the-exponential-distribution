interface TimeInputProps {
  value: number
  onChange: (value: number) => void
}

const TimeInput = ({ value, onChange }: TimeInputProps) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <label htmlFor="time-input" className="mb-2 block text-sm font-semibold text-slate-800">
        Time (t)
      </label>
      <input
        id="time-input"
        type="number"
        min={0}
        step={0.1}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-blue-500 focus:ring-2"
      />
    </section>
  )
}

export default TimeInput
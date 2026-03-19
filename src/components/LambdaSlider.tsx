interface LambdaSliderProps {
  value: number
  onChange: (value: number) => void
}

const LambdaSlider = ({ value, onChange }: LambdaSliderProps) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <label className="mb-2 block text-sm font-semibold text-slate-800">Lambda (lambda): {value.toFixed(2)}</label>
      <input
        type="range"
        min={0.1}
        max={10}
        step={0.1}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200"
      />
      <p className="mt-2 text-sm text-slate-500">Higher lambda means events happen faster.</p>
    </section>
  )
}

export default LambdaSlider
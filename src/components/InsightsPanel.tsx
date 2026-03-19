interface InsightsPanelProps {
  lambda: number
  time: number
}

const InsightsPanel = ({ lambda, time }: InsightsPanelProps) => {
  const probability = 1 - Math.exp(-lambda * time)

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-2 text-base font-semibold text-slate-800">Insight</h2>
      <p className="text-sm text-slate-700">
        There is a {(probability * 100).toFixed(1)}% chance the event happens within {time} units of time.
      </p>
      <p className="mt-2 text-sm text-slate-500">
        The exponential distribution is memoryless: past waiting does not change future probability.
      </p>
    </section>
  )
}

export default InsightsPanel
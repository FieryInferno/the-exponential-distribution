interface ResultsCardProps {
  lambda: number
  time: number
}

const ResultsCard = ({ lambda, time }: ResultsCardProps) => {
  const cdf = 1 - Math.exp(-lambda * time)
  const survival = Math.exp(-lambda * time)
  const mean = 1 / lambda

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-3 text-base font-semibold text-slate-800">Results</h2>
      <div className="space-y-2 text-sm text-slate-700">
        <p>
          <span className="font-semibold">P(T less than or equal t):</span> {cdf.toFixed(4)}
        </p>
        <p>
          <span className="font-semibold">P(T greater than t):</span> {survival.toFixed(4)}
        </p>
        <p>
          <span className="font-semibold">Mean:</span> {mean.toFixed(4)}
        </p>
      </div>
    </section>
  )
}

export default ResultsCard
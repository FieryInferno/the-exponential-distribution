import { useState } from 'react'
import ExponentialChart from '../components/ExponentialChart'
import InsightsPanel from '../components/InsightsPanel'
import LambdaSlider from '../components/LambdaSlider'
import ModeToggle from '../components/ModeToggle'
import Presets from '../components/Presets'
import ResultsCard from '../components/ResultsCard'
import TimeInput from '../components/TimeInput'

const Graph = () => {
  const [lambda, setLambda] = useState<number>(1)
  const [time, setTime] = useState<number>(1)
  const [chartMode, setChartMode] = useState<'pdf' | 'cdf'>('pdf')

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="space-y-4">
          <LambdaSlider value={lambda} onChange={setLambda} />
          <TimeInput value={time} onChange={setTime} />
          <Presets onSelect={setLambda} />
          <ModeToggle mode={chartMode} onChange={setChartMode} />
        </div>

        <div className="space-y-4 md:col-span-2">
          <ExponentialChart lambda={lambda} time={time} mode={chartMode} />
          <ResultsCard lambda={lambda} time={time} />
        </div>
      </div>

      <InsightsPanel lambda={lambda} time={time} />
    </>
  )
}

export default Graph

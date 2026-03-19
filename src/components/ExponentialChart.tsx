import {
  CategoryScale,
  Chart as ChartJS,
  type ChartOptions,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Legend, Tooltip)

interface ExponentialChartProps {
  lambda: number
  time: number
}

const ExponentialChart = ({ lambda, time }: ExponentialChartProps) => {
  const xValues = Array.from({ length: 101 }, (_, index) => Number((index * 0.1).toFixed(1)))
  const yValues = xValues.map((x) => lambda * Math.exp(-lambda * x))

  const data = {
    labels: xValues,
    datasets: [
      {
        label: 'Exponential PDF',
        data: yValues,
        borderColor: 'rgb(37, 99, 235)',
        backgroundColor: 'rgba(37, 99, 235, 0.2)',
        pointRadius: 0,
        tension: 0.25,
      },
      {
        label: 'Selected t',
        data: xValues.map((x) => (Math.abs(x - Number(time.toFixed(1))) < 0.05 ? lambda * Math.exp(-lambda * x) : null)),
        borderColor: 'rgb(245, 158, 11)',
        backgroundColor: 'rgb(245, 158, 11)',
        pointRadius: 4,
        showLine: false,
      },
    ],
  }

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
    },
    scales: {
      x: {
        title: { display: true, text: 'Time (t)' },
      },
      y: {
        title: { display: true, text: 'Density f(t)' },
      },
    },
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-3 text-base font-semibold text-slate-800">Probability Density Curve</h2>
      <div className="h-72">
        <Line data={data} options={options} />
      </div>
    </section>
  )
}

export default ExponentialChart
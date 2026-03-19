import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Filler, Tooltip, Legend);

interface Props {
  lambda: number;
  time: number;
  mode: "pdf" | "cdf";
}

const ExponentialChart: React.FC<Props> = ({ lambda, time, mode }) => {
  const xValues = Array.from({ length: 200 }, (_, i) => i * 0.05);

  const pdf = (x: number) => lambda * Math.exp(-lambda * x);
  const cdf = (x: number) => 1 - Math.exp(-lambda * x);

  const yValues = xValues.map((x) => (mode === "pdf" ? pdf(x) : cdf(x)));

  const shadedData = xValues.map((x) =>
    x <= time ? (mode === "pdf" ? pdf(x) : cdf(x)) : null
  );

  const data = {
    labels: xValues,
    datasets: [
      {
        label: mode === "pdf" ? "PDF" : "CDF",
        data: yValues,
        borderWidth: 2,
        tension: 0.4,
      },
      {
        label: "Selected Area",
        data: shadedData,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const options = {
    plugins: {
      tooltip: {
        callbacks: {
          label: (ctx: any) =>
            `Time: ${ctx.label}, Value: ${ctx.raw.toFixed(4)}`,
        },
      },
    },
  };

  const verticalLinePlugin = {
    id: "verticalLine",
    afterDraw: (chart: any) => {
      const { ctx, scales } = chart;
      const xScale = scales.x;
      const yScale = scales.y;

      const xPixel = xScale.getPixelForValue(time);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(xPixel, yScale.top);
      ctx.lineTo(xPixel, yScale.bottom);
      ctx.lineWidth = 2;
      ctx.stroke();

      // Label
      ctx.fillText(`t = ${time.toFixed(2)}`, xPixel + 5, yScale.top + 15);

      ctx.restore();
    },
  };

  return (
    <div className="p-4 border rounded-2xl shadow bg-white">
      <Line data={data} options={options} plugins={[verticalLinePlugin]} />
    </div>
  );
};

export default ExponentialChart;
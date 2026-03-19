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
}

const ExponentialChart: React.FC<Props> = ({ lambda, time }) => {
  const xValues = Array.from({ length: 200 }, (_, i) => i * 0.05);
  const yValues = xValues.map((x) => lambda * Math.exp(-lambda * x));

  // Shaded area (0 to t)
  const shadedData = xValues.map((x) => (x <= time ? lambda * Math.exp(-lambda * x) : null));

  const data = {
    labels: xValues,
    datasets: [
      {
        label: "PDF",
        data: yValues,
        borderWidth: 2,
        tension: 0.4,
      },
      {
        label: "P(T ≤ t)",
        data: shadedData,
        fill: true,
        tension: 0.4,
      },
    ],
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
      ctx.restore();
    },
  };

  return (
    <div className="p-4 border rounded-2xl shadow">
      <Line data={data} plugins={[verticalLinePlugin]} />
    </div>
  );
};

export default ExponentialChart;

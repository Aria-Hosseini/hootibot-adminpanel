import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import type { ChartOptions } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const lineColor = "#7c3aed";

const data = {
  labels: [
    "فروردین", "اردیبهشت", "خرداد", "تیر",
    "مرداد", "شهریور", "مهر", "آبان",
    "آذر", "دی", "بهمن", "اسفند",
  ],
  datasets: [
    {
      label: "تعداد ثبت‌نامی‌ها",
      data: [30, 45, 60, 50, 70, 90, 85, 60, 75, 95, 100, 120],
      borderColor: lineColor,
      backgroundColor: "rgba(124, 58, 237, 0.2)",
      tension: 0.4,
      fill: true,
    },
  ],
};

const shadowPlugin = {
  id: "shadowLine",
  beforeDatasetsDraw(chart: any) {
    const { ctx } = chart;
    chart.data.datasets.forEach((_dataset: any, i: number) => {
      const meta = chart.getDatasetMeta(i);
      if (!meta.hidden) {
        ctx.save();
        ctx.shadowColor = lineColor;
        ctx.shadowBlur = 26;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 20;
        ctx.lineWidth = 3;

        ctx.strokeStyle = lineColor;
        ctx.beginPath();
        meta.dataset.draw(ctx);
        ctx.stroke();
        ctx.restore();
      }
    });
  },
};

const options: ChartOptions<"line"> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "top",
    },
  },
  scales: {
    y: {
      beginAtZero: true,
    },
  },
};

export default function RegistrationChart() {
  return <Line data={data} options={options} plugins={[shadowPlugin]} />;
}

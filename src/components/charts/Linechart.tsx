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
import type { ChartOptions, ChartData } from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function generateRandomData(length: number, min = 50, max = 300): number[] {
  return Array.from({ length }, () =>
    Math.floor(Math.random() * (max - min + 1)) + min
  );
}

export default function Linechart() {
  const option: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false, // ❗️ کلید رسپانسیو شدن نسبت به ارتفاع دیو
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "روند کاربران در سال ۲۰۲۵",
      },
    },
    layout: {
      padding: 10,
    },
  };

  const data: ChartData<"line"> = {
    labels: [
      "فروردین",
      "اردیبهشت",
      "خرداد",
      "تیر",
      "مرداد",
      "شهریور",
      "مهر",
      "آبان",
      "آذر",
      "دی",
      "بهمن",
      "اسفند",
    ],
    datasets: [
      {
        label: "کاربران جدید",
        data: generateRandomData(12),
        borderColor: "rgb(75, 192, 192)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        tension: 0.3,
      },
      {
        label: "کاربران فعال",
        data: generateRandomData(12),
        borderColor: "rgb(217, 17, 17)",
        backgroundColor: "rgba(217, 17, 17, 0.2)",
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="w-full h-[250px] sm:h-[250px] md:h-[500px] lg:h-[300px]">
      <Line options={option} data={data} />
    </div>
  );
}

"use client";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
  TimeScale,
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend, TimeScale);

export function VotesLineChart({ labels, values }: { labels: string[]; values: number[] }) {
  const data = {
    labels,
    datasets: [
      {
        label: "Cumulative Votes",
        data: values,
        borderColor: "#FFDD57",
        backgroundColor: "rgba(255,221,87,0.2)",
        tension: 0.35,
        fill: true,
      },
    ],
  };
  const options = {
    responsive: true,
    plugins: {
      legend: { labels: { color: "#fff" } },
      tooltip: { enabled: true },
    },
    scales: {
      x: { ticks: { color: "#A0A0A0" }, grid: { color: "#2A2A2A" } },
      y: { ticks: { color: "#A0A0A0" }, grid: { color: "#2A2A2A" } },
    },
  } as const;
  return <Line data={data} options={options} />;
}

export function VotesBarChart({ labels, values }: { labels: string[]; values: number[] }) {
  const data = {
    labels,
    datasets: [
      {
        label: "Daily Votes",
        data: values,
        backgroundColor: "rgba(107,33,168,0.7)",
        borderRadius: 6,
      },
    ],
  };
  const options = {
    responsive: true,
    plugins: {
      legend: { labels: { color: "#fff" } },
    },
    scales: {
      x: { ticks: { color: "#A0A0A0" }, grid: { color: "#2A2A2A" } },
      y: { ticks: { color: "#A0A0A0" }, grid: { color: "#2A2A2A" } },
    },
  } as const;
  return <Bar data={data} options={options} />;
}




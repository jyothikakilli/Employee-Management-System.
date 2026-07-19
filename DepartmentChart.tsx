import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function DepartmentChart() {
  const data = {
    labels: ["IT", "HR", "Finance", "Marketing", "Sales"],
    datasets: [
      {
        data: [45, 20, 18, 12, 30],
        backgroundColor: [
          "#2563eb",
          "#22c55e",
          "#f59e0b",
          "#ef4444",
          "#9333ea",
        ],
      },
    ],
  };

  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0 8px 20px rgba(0,0,0,.08)",
      }}
    >
      <h2 style={{ color: "#1e3a8a", marginBottom: "20px" }}>
        Department Distribution
      </h2>

      <Pie data={data} />
    </div>
  );
}
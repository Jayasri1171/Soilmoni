import { useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip
);

function Analytics() {
  // date range state
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const labels = ["10:00", "10:05", "10:10", "10:15", "10:20"];

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } }
  };

  const charts = [
    { title: "Soil Moisture (%)", color: "#16a34a", data: [62, 64, 60, 58, 65] },
    { title: "Temperature (°C)", color: "#f97316", data: [24, 25, 26, 27, 26] },
    { title: "Humidity (%)", color: "#0ea5e9", data: [80, 82, 81, 83, 84] },
    { title: "pH Level", color: "#8b5cf6", data: [7.2, 7.1, 6.9, 6.8, 7.0] }
  ];

  const applyFilter = () => {
    console.log("Filtering from:", fromDate, "to:", toDate);
    // later: fetch backend data using date range
  };

  return (
    <div className="analytics-page">
      <h2>📊 Soil Analytics</h2>
      <p className="subtitle">Soil parameters monitored over time</p>

      {/* Date Range Filter */}
      <div className="date-filter">
        <div>
          <label>From</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </div>

        <div>
          <label>To</label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />
        </div>

        <button onClick={applyFilter}>Apply</button>
      </div>

      {/* Charts */}
      <div className="chart-grid">
        {charts.map((chart, index) => (
          <div className="chart-card" key={index}>
            <h4>{chart.title}</h4>
            <div className="chart-wrapper">
              <Line
                data={{
                  labels,
                  datasets: [
                    {
                      data: chart.data,
                      borderColor: chart.color,
                      tension: 0.4
                    }
                  ]
                }}
                options={chartOptions}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Analytics;
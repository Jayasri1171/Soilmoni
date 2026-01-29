import { useEffect, useState } from "react";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    // replace later with backend API
    setHistory([
      { time: "10:00 AM", moisture: "62%", temp: "24°C", ph: "7.1", status: "Good" },
      { time: "10:05 AM", moisture: "65%", temp: "25°C", ph: "7.0", status: "Good" },
      { time: "10:10 AM", moisture: "58%", temp: "26°C", ph: "6.5", status: "Warning" },
      { time: "10:15 AM", moisture: "55%", temp: "27°C", ph: "6.2", status: "Critical" }
    ]);
  }, []);

  return (
    <div className="history-page">
      <h2>📜 Soil Data History</h2>
      <p className="subtitle">Previous soil readings recorded over time</p>

      {/* Filters */}
      <div className="filters">
        <input type="date" />
        <button>Filter</button>
      </div>

      {/* Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Moisture</th>
              <th>Temperature</th>
              <th>pH</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {history.map((row, index) => (
              <tr key={index}>
                <td>{row.time}</td>
                <td>{row.moisture}</td>
                <td>{row.temp}</td>
                <td>{row.ph}</td>
                <td>
                  <span className={`badge ${row.status.toLowerCase()}`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default History;

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import { ChartNoAxesCombined } from "lucide-react";

function StockChart() {
  const [chartData, setChartData] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/history")
      .then(response => {
        if (!response.ok) {
          throw new Error("Unable to load historical data");
        }
        return response.json();
      })
      .then(data => setChartData(data))
      .catch(() => setError("Could not connect to the backend."));
  }, []);

  return (
    <section className="card chart-card">
      <div className="section-heading">
        <div>
          <h2>Historical Stock Prices</h2>
          <p>Monthly YES Bank closing price trend.</p>
        </div>
        <ChartNoAxesCombined className="heading-icon" size={23} />
      </div>

      {error ? (
        <p className="chart-message">{error}</p>
      ) : chartData.length === 0 ? (
        <p className="chart-message">Loading historical data...</p>
      ) : (
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 10, right: 20, left: 5, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

              <XAxis
                dataKey="date"
                tick={{ fontSize: 11 }}
                interval="preserveStartEnd"
              />

              <YAxis
                tick={{ fontSize: 11 }}
                domain={["auto", "auto"]}
              />

              <Tooltip
                formatter={(value) => [`₹${Number(value).toFixed(2)}`, "Close"]}
              />

              <Line
                type="monotone"
                dataKey="close"
                stroke="#2563eb"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}

export default StockChart;

import React from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer, AreaChart, Area
} from "recharts";

function Charts({ temperature }) {

  const data = [
    { year: "2020", temp: 1, risk: 20 },
    { year: "2030", temp: temperature, risk: temperature * 30 },
    { year: "2040", temp: temperature + 0.5, risk: (temperature + 0.5) * 35 },
    { year: "2050", temp: temperature + 1, risk: (temperature + 1) * 40 },
  ];

  return (
    <div className="chart-card">
      <h2>📊 Climate Prediction & Risk</h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Line dataKey="temp" stroke="#00ffff" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>

      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Area dataKey="risk" fill="red" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Charts;
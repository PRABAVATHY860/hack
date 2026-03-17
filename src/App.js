import React, { useState } from "react";
import DashboardCards from "./components/DashboardCards";
import ClimateMap from "./components/ClimateMap";
import Charts from "./components/Charts";

function App() {
  const [temperature, setTemperature] = useState(1.5);
  const [co2, setCO2] = useState(400);

  return (
    <div className="app">

      <h1>🌍 Smart Ocean Climate Analytics System </h1>

      {/* CONTROLS */}
      <div className="controls">
        <div className="control-box">
          🌡 Temp: {temperature}°C
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={temperature}
            onChange={(e) => setTemperature(parseFloat(e.target.value))}
          />
        </div>

        <div className="control-box">
          🏭 CO₂: {co2}
          <input
            type="range"
            min="300"
            max="600"
            value={co2}
            onChange={(e) => setCO2(parseInt(e.target.value))}
          />
        </div>
      </div>

      {/* ✅ ONLY ONCE */}
      <DashboardCards temperature={temperature} />

      {/* 🌍 MAP */}
      <ClimateMap temperature={temperature} />

      {/* 📊 CHART */}
      <Charts temperature={temperature} />

    </div>
  );
}

export default App;
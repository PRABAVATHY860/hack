import React from "react";

function DashboardCards({ temperature }) {
  const glacier = temperature * 12;
  const sea = temperature * 3.5;
  const coral = temperature * 25;

  const risk = (glacier * 0.3 + sea * 10 + coral * 0.6).toFixed(1);

  return (
    <div className="grid">

      <div className="card">
        <h2>🧊 Glacier Melt</h2>
        <p>{glacier.toFixed(1)}%</p>
      </div>

      <div className="card">
        <h2>🌊 Sea Level</h2>
        <p>{sea.toFixed(2)} m</p>
      </div>

      <div className="card">
        <h2>🐠 Coral Risk</h2>
        <p>{coral.toFixed(0)}%</p>
      </div>

      <div className="card">
        <h2>🤖 AI Risk</h2>
        <div className="risk-circle">{risk}</div>
      </div>

    </div>
  );
}

export default DashboardCards;
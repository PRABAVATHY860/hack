import React, { useState } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

function ClimateMap({ temperature }) {
  const [selected, setSelected] = useState(null);

  return (
    <div className="map-container">
      <h2>🌍 Global Climate Risk Map</h2>

      <ComposableMap>
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const variation = (geo.rsmKey.charCodeAt(0) % 10) / 10;
              const temp = temperature + variation;

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#1e90ff"
                  onClick={() =>
                    setSelected({
                      name: geo.properties.name,
                      temp,
                    })
                  }
                  style={{
                    hover: { fill: "#00ffff" }
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>

      {/* 📍 CLICK DATA */}
      {selected && (
        <div className="country-panel">
          <h3>📍 {selected.name}</h3>
          <p>🌡 Temp: {selected.temp.toFixed(2)}°C</p>
          <p>🧊 Glacier: {(selected.temp * 12).toFixed(1)}%</p>
          <p>🌊 Sea Level: {(selected.temp * 3.5).toFixed(2)} m</p>
          <p>🐠 Coral: {(selected.temp * 25).toFixed(0)}%</p>
        </div>
      )}
    </div>
  );
}

export default ClimateMap;
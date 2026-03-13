import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function Dashboard() {

  const [alerts, setAlerts] = useState([]);

  useEffect(() => {

    fetch("http://localhost:5000/alerts")
      .then((res) => res.json())
      .then((data) => {
        setAlerts(data);
      })
      .catch((error) => {
        console.log("Error fetching alerts:", error);
      });

  }, []);

  return (
    <div style={{ textAlign: "center" }}>

      <h1>Authority Monitoring Dashboard</h1>

      <MapContainer
        center={[12.9716, 77.5946]}
        zoom={13}
        style={{ height: "500px", width: "90%", margin: "auto" }}
      >

        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {alerts.map((alert, index) => (

          <Marker
            key={index}
            position={[alert.latitude, alert.longitude]}
          >

            <Popup>
              🚨 SOS Alert <br />
              Latitude: {alert.latitude} <br />
              Longitude: {alert.longitude}
            </Popup>

          </Marker>

        ))}

      </MapContainer>

    </div>
  );
}

export default Dashboard;
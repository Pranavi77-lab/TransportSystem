import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";

import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";

// Bus icon
const busIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/61/61231.png",
  iconSize: [40, 40]
});

function App() {

  const [position, setPosition] = useState(null);

  // Bus route
  const safeRoute = [
    [12.9716,77.5946],
    [12.9722,77.5950],
    [12.9728,77.5960],
    [12.9735,77.5970],
    [12.9740,77.5980],
    [12.9746,77.5990]
  ];

  // Check route deviation
  function checkRouteDeviation(lat, lng) {

    const threshold = 0.01;

    for (let point of safeRoute) {

      const routeLat = point[0];
      const routeLng = point[1];

      const distance =
        Math.sqrt(
          Math.pow(lat - routeLat, 2) +
          Math.pow(lng - routeLng, 2)
        );

      if (distance < threshold) {
        return false;
      }

    }

    return true;
  }

  // Start trip
  function startTrip() {

    if (navigator.geolocation) {

      navigator.geolocation.watchPosition((pos) => {

        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        setPosition([lat, lng]);

        const deviated = checkRouteDeviation(lat, lng);

        if (deviated) {
          alert("⚠ Route deviation detected!");
        }

      });

    } else {
      alert("Geolocation not supported");
    }

  }

  // Send SOS
  function sendSOS() {

    if (!position) {
      alert("Location not available yet");
      return;
    }

    fetch("http://localhost:5000/sos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        latitude: position[0],
        longitude: position[1]
      })
    })
    .then(res => res.json())
    .then(data => {
      alert("🚨 SOS Alert Sent");
      console.log(data);
    });

  }

  return (

    <div style={{ textAlign: "center" }}>

      <h1>Smart Public Transport Safety System</h1>

      <br/>

      <button
        onClick={startTrip}
        style={{ padding: "10px 20px", fontSize: "16px" }}
      >
        Start Trip
      </button>

      <br/><br/>

      <button
        onClick={sendSOS}
        style={{
          backgroundColor: "red",
          color: "white",
          padding: "12px 25px",
          fontSize: "18px",
          border: "none",
          borderRadius: "5px"
        }}
      >
        SOS Emergency
      </button>

      <br/><br/>

      <button
        onClick={() => window.location.href="/dashboard"}
        style={{ padding: "10px 20px", fontSize: "16px" }}
      >
        Authority Dashboard
      </button>

      <br/><br/>

      <MapContainer
        center={position ? position : [12.9716,77.5946]}
        zoom={14}
        style={{ height: "450px", width: "80%", margin: "auto" }}
      >

        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Route Line */}
        <Polyline
          positions={safeRoute}
          color="blue"
          weight={6}
        />

        {/* Bus Marker */}
        {position && (
          <Marker position={position} icon={busIcon}>
            <Popup>
              Passenger Current Location
            </Popup>
          </Marker>
        )}

      </MapContainer>

    </div>

  );

}

export default App;
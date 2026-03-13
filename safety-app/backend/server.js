const express = require("express");
const cors = require("cors");

const app = express();

let alerts = [];

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running successfully");
});

app.post("/sos", (req, res) => {

  const { latitude, longitude } = req.body;

  const alert = {
    latitude: latitude,
    longitude: longitude
  };

  alerts.push(alert);

  console.log("🚨 SOS ALERT RECEIVED");
  console.log("Location:", latitude, longitude);

  res.json({
    message: "SOS received"
  });

});

app.get("/alerts", (req, res) => {
  res.json(alerts);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
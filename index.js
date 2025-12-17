const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

// 👇 PUT YOUR ESP8266 IP ADDRESS HERE
const ESP_IP = "http://192.168.170.171";

// LED 1 ON
app.get("/led1/on", async (req, res) => {
  await axios.get(`${ESP_IP}/led1/on`);
  res.send("LED 1 ON");
});

// LED 1 OFF
app.get("/led1/off", async (req, res) => {
  await axios.get(`${ESP_IP}/led1/off`);
  res.send("LED 1 OFF");
});

// LED 2 ON
app.get("/led2/on", async (req, res) => {
  await axios.get(`${ESP_IP}/led2/on`);
  res.send("LED 2 ON");
});

// LED 2 OFF
app.get("/led2/off", async (req, res) => {
  await axios.get(`${ESP_IP}/led2/off`);
  res.send("LED 2 OFF");
});

// START SERVER
app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});

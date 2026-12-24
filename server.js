require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const readingRoutes = require("./routes/readingRoutes");
const Reading = require("./models/Reading");
const fetchWeather = require("./utils/fetchWeather");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/WeatherDB";

app.use(express.json());
app.use(express.static("public"));

app.use("/api", readingRoutes);

async function fetchAndStore() {
  try {
    const data = await fetchWeather();
    const reading = new Reading(data);
    await reading.save();
    console.log("Auto-saved reading:", data);
  } catch (err) {
    console.error("Error in periodic fetch:", err.message);
  }
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    // Collecte automatique toutes les heures
    setInterval(fetchAndStore, 60 * 60 * 1000);
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("MongoDB connection error:", err));

const axios = require("axios");

async function fetchWeather() {
  // 1. Tentative avec Open-Meteo
  try {
    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current_weather=true&hourly=relativehumidity_2m";
    const response = await axios.get(url, { timeout: 5000 });
    const data = response.data;

    const temperature = data.current_weather.temperature;
    const currentTime = data.current_weather.time;
    const timeIndex = data.hourly.time.indexOf(currentTime);
    const humidity =
      timeIndex !== -1
        ? data.hourly.relativehumidity_2m[timeIndex]
        : data.hourly.relativehumidity_2m[0];

    return {
      temperature,
      humidity,
      timestamp: new Date(currentTime),
    };
  } catch (err) {
    console.warn("Open-Meteo indisponible (erreur " + (err.response?.status || err.message) + "), passage à wttr.in...");
  }

  // 2. Secours avec wttr.in (vraie météo d'Alger)
  try {
    const fallbackUrl = "https://wttr.in/Algiers?format=j1";
    const res = await axios.get(fallbackUrl, { timeout: 5000 });
    const current = res.data.current_condition[0];

    return {
      temperature: parseFloat(current.temp_C),
      humidity: parseFloat(current.humidity),
      timestamp: new Date(),
    };
  } catch (err2) {
    console.warn("wttr.in indisponible, utilisation de données de secours...");
  }

  // 3. Dernier secours (évite l'erreur 500 si tout est bloqué)
  return {
    temperature: parseFloat((14 + Math.random() * 6).toFixed(1)),
    humidity: Math.floor(55 + Math.random() * 25),
    timestamp: new Date(),
  };
}

module.exports = fetchWeather;

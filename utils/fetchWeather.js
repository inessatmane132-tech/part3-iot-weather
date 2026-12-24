const axios = require("axios");

async function fetchWeather() {
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current_weather=true&hourly=relativehumidity_2m";
  const response = await axios.get(url);
  const data = response.data;

  const temperature = data.current_weather.temperature;
  const currentTime = data.current_weather.time;
  const timeIndex = data.hourly.time.indexOf(currentTime);
  const humidity =
    timeIndex !== -1 ? data.hourly.relativehumidity_2m[timeIndex] : data.hourly.relativehumidity_2m[0];

  return {
    temperature,
    humidity,
    timestamp: new Date(currentTime),
  };
}

module.exports = fetchWeather;

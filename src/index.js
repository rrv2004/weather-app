import "./style.css";
import { fetchWeather, processWeatherData } from "./weather";

const form = document.getElementById("weather-form");
const input = document.getElementById("location-input");
const output = document.getElementById("weather-output");
const loading = document.getElementById("loading");

function displayWeather(weather) {
  output.innerHTML = `
    <h2>${weather.city}</h2>
    <p>Temperature: ${weather.temperature}°C</p>
    <p>Feels like: ${weather.feelslike}°C</p>
    <p>${weather.description}</p>
    <img src="https://openweathermap.org/img/wn/${weather.icon}@2x.png" />
  `;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const location = input.value.trim();
  if (!location) return;

  loading.style.display = "block";
  output.innerHTML = "";

  const rawData = await fetchWeather(location);
  const weather = processWeatherData(rawData);

  loading.style.display = "none";
  displayWeather(weather);
});

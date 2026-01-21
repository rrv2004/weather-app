const API_KEY = process.env.WEATHER_API_KEY;


export async function fetchWeather(location) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${API_KEY}`
    );

    const data = await response.json();
    console.log("Raw API data:", data);
    return data;
  } catch (error) {
    console.error("Error fetching weather:", error);
  }
}
export function processWeatherData(data){
    return{
        city: data.name,
        temperature: data.main.temp,
        feelslike: data.main.feels_like,
        description:data.weather[0].description,
        icon:data.weather[0].icon,
    };
}

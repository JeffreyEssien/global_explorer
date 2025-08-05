import axios from 'axios'

const OPENWEATHER_API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY
const GEO_API = 'https://ipapi.co/json/'

export async function fetchWeatherData() {
  try {
    // Step 1: Get IP-based location
    const geoRes = await axios.get(GEO_API)
    const { latitude, longitude, city, country_name } = geoRes.data

    // Step 2: Get Weather
    const weatherRes = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${OPENWEATHER_API_KEY}&units=metric`
    )

    return {
      city,
      country: country_name,
      temp: weatherRes.data.main.temp,
      condition: weatherRes.data.weather[0].description,
      icon: weatherRes.data.weather[0].icon,
    }
  } catch (err) {
    console.error('Weather API Error:', err)
    return null
  }
}

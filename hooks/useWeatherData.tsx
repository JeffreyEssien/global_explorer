import useSWR from 'swr'
import axios from 'axios'

const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY
const fetcher = (url: string) => axios.get(url).then(res => res.data)

export interface WeatherData {
  temp: number
  feels_like: number
  humidity: number
  pressure: number
  wind_speed: number
  description: string
  icon: string
  condition: string
}

export default function useWeatherData(lat: number | null, lon: number | null) {
  const shouldFetch = lat !== null && lon !== null

  const { data, error, isValidating } = useSWR(
    shouldFetch
      ? `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      : null,
    fetcher
  )

  const weather: WeatherData | null = data
    ? {
        temp: data.main.temp,
        feels_like: data.main.feels_like,
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        wind_speed: data.wind.speed,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        condition: data.weather[0].main,
      }
    : null

  return {
    data: weather,
    isLoading: !data && !error,
    error,
    isValidating,
  }
}

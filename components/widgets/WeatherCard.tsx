'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'

const OPENWEATHER_API_KEY = 'a5f5cc215bc4b0f06788766a829fca5c' // <-- Replace with your real API key

interface WeatherCardProps {
  lat: number
  lon: number
}

export default function WeatherCard({ lat, lon }: WeatherCardProps) {
  const [weather, setWeather] = useState<{
    temp: number
    condition: string
    icon: string
  } | null>(null)

  useEffect(() => {
    async function fetchWeather() {
      if (!lat || !lon) return

      try {
        const weatherRes = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric`
        )

        setWeather({
          temp: weatherRes.data.main.temp,
          condition: weatherRes.data.weather[0].description,
          icon: weatherRes.data.weather[0].icon,
        })
      } catch (error) {
        console.error('Weather API Error:', error)
      }
    }
    fetchWeather()
  }, [lat, lon])

  if (!weather)
    return (
      <motion.div
        className="w-full sm:w-[350px] bg-gradient-to-br from-blue-500 to-indigo-700 text-white p-6 rounded-xl shadow-xl animate-pulse"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Loading weather...
      </motion.div>
    )

  return (
    <motion.div
      className="w-full sm:w-[350px] bg-gradient-to-br from-blue-500 to-indigo-700 text-white p-6 rounded-xl shadow-xl hover:scale-[1.01] transition-transform duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="flex flex-col items-center">
        <img
          src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
          alt="Weather Icon"
          className="w-20 h-20"
        />
        <h2 className="text-4xl font-bold mb-2">{weather.temp.toFixed(1)}°C</h2>
        <p className="capitalize text-lg">{weather.condition}</p>
      </div>
    </motion.div>
  )
}

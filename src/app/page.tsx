'use client'

import { useState } from 'react'
import SearchBar from '../../components/SearchBar'          // Your search input component
import useCountryData from '../../hooks/useCountryData'            // Hook fetching country info
import CountryInfoCard from '../../components/cards/CountryInfoCards' // Animated country info card
import WeatherCard from '../../components/widgets/WeatherCard'     // Weather card (uses IP location fallback)
import NewsWidget from '../../components/widgets/NewsWidget'

export default function Home() {
  const [query, setQuery] = useState('Nigeria') // default country
  const { data: country, isLoading: loadingCountry } = useCountryData(query)

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 sm:p-12 flex flex-col items-center gap-12">
      <SearchBar onSearch={setQuery} />

      {loadingCountry && (
        <p className="text-primary animate-pulse text-lg">Loading country data...</p>
      )}

      {country && (
        <>
          <CountryInfoCard data={country} />
          <WeatherCard lat={country.latlng[0]} lon={country.latlng[1]} />
        </>
      )}
      <NewsWidget countryName={country?.name || 'Nigeria'} />
    </main>
  )
}

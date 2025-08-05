import { useEffect, useState } from 'react'
import axios from 'axios'

export interface CountryData {
  name: string
  latlng: [number, number]
  population: number
  capital: string
  flags: {
    png: string
  }
  region: string
  subregion: string
  cca2: string
  timezone: string
  languages: string[]
  currencies: string[]
  flagEmoji: string
  flag: string
}

export default function useCountryData(query: string) {
  const [data, setData] = useState<CountryData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!query) return

    const fetchCountry = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const res = await axios.get(
          `https://restcountries.com/v3.1/name/${query}?fullText=true`
        )
        const country = res.data[0]

        const parsed: CountryData = {
          name: country.name.common,
          latlng: country.latlng,
          population: country.population,
          capital: country.capital?.[0] ?? 'N/A',
          flags: {
            png: country.flags.png
          },
          region: country.region,
          subregion: country.subregion,
          cca2: country.cca2,
          timezone: country.timezones?.[0] ?? 'Unknown',
          languages: Object.values(country.languages || {}),
          currencies: Object.keys(country.currencies || {}),
          flagEmoji: country.flag,
          flag: country.flags?.png ?? ''
        }

        setData(parsed)
      } catch (err) {
        setError('Country not found')
        setData(null)
      } finally {
        setIsLoading(false)
      }
    }

    fetchCountry()
  }, [query])

  return { data, isLoading, error }
}

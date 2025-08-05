'use client'

import { motion } from 'framer-motion'
import useCountryData, { CountryData } from '../../hooks/useCountryData'
import { Globe, Landmark, Users, Clock, MapPin, Languages, DollarSign } from 'lucide-react'

export default function CountryInfoCard({ data }: { data: CountryData }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl p-6 sm:p-8 rounded-2xl shadow-xl bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 relative overflow-hidden hover:ring-2 hover:ring-primary hover:scale-[1.01] transition-all duration-300"
    >
      {/* FLAG */}
      <div className="flex items-center gap-4 mb-6">
        <img
          src={data.flag}
          alt={`${data.name} flag`}
          className="w-16 h-10 object-cover rounded shadow-md border border-gray-300 dark:border-gray-700"
        />
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">{data.name}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{data.flagEmoji}</p>
        </div>
      </div>

      {/* GRID INFO */}
      <div className="grid sm:grid-cols-2 gap-6 text-base leading-relaxed">
        <InfoItem icon={<Landmark className="w-5 h-5" />} label="Capital" value={data.capital} />
        <InfoItem icon={<Users className="w-5 h-5" />} label="Population" value={data.population.toLocaleString()} />
        <InfoItem icon={<Globe className="w-5 h-5" />} label="Region" value={`${data.region}, ${data.subregion}`} />
        <InfoItem icon={<MapPin className="w-5 h-5" />} label="Coordinates" value={`${data.latlng[0]}, ${data.latlng[1]}`} />
        <InfoItem icon={<Clock className="w-5 h-5" />} label="Timezone" value={data.timezone} />
        <InfoItem icon={<Languages className="w-5 h-5" />} label="Languages" value={data.languages.join(', ')} />
        <InfoItem icon={<DollarSign className="w-5 h-5" />} label="Currencies" value={data.currencies.join(', ')} />
      </div>
    </motion.div>
  )
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-1 text-primary">{icon}</div>
      <div>
        <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">{label}</p>
        <p className="text-base">{value}</p>
      </div>
    </div>
  )
}

'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'

interface NewsArticle {
  title: string
  description: string
  url: string
  source: { name: string }
  publishedAt: string
}

export default function NewsWidget({ countryName }: { countryName: string }) {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [showAll, setShowAll] = useState(false)

  const GNEWS_API_KEY = 'bd496f581f324fcea39d86f56b6cb8ac' // <-- Replace with your actual key

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get(
          `https://gnews.io/api/v4/search?q=${countryName}&lang=en&country=us&max=10&apikey=${GNEWS_API_KEY}`
        )
        setArticles(res.data.articles)
      } catch (error) {
        console.error('Error fetching news:', error)
      }
    }

    fetchNews()
  }, [countryName])

  if (!articles.length) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-xl shadow-xl bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 w-full max-w-3xl"
    >
      <h2 className="text-xl font-bold mb-4">Latest News in {countryName}</h2>

      <ul className="space-y-4">
        {articles.slice(0, showAll ? articles.length : 1).map((article, index) => (
          <li key={index}>
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold hover:underline">
              {article.title}
            </a>
            <p className="text-sm text-gray-500 dark:text-gray-400">{article.description}</p>
            <p className="text-xs text-gray-400">{new Date(article.publishedAt).toLocaleString()}</p>
          </li>
        ))}
      </ul>

      {!showAll && articles.length > 1 && (
        <button
          onClick={() => setShowAll(true)}
          className="mt-4 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-all"
        >
          Show more
        </button>
      )}
    </motion.div>
  )
}

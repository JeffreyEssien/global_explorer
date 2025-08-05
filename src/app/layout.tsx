// app/layout.tsx
import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import ClientWrapper from '../../components/ui/ClientWrapper'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Global Explorer',
  description: 'A premium API-powered world dashboard',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={`${inter.className} bg-white text-black dark:bg-gray-950 dark:text-white transition-colors duration-300`}
      >
        <ClientWrapper />
        <main className="min-h-screen flex flex-col items-center justify-start p-4 sm:p-8">
          {children}
        </main>
      </body>
    </html>
  )
}

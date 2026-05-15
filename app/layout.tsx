import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ECU Mappe - Rimappature Professionali B2B',
  description: 'Servizi professionali di rimappatura ECU per officine e preparatori. EGR, DTC, DPF, Stage 1, Stage 2, Immo Off.',
  keywords: 'ECU, rimappatura, tuning, EGR, DTC, DPF, Stage 1, Stage 2, Immo Off, B2B',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it" className="bg-background">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'LocalPilot — The Complete SMS Toolkit for Local Businesses',
  description: 'MissedCallText + ReactivateHQ in one bundle. Never miss a lead and bring back every client who drifted. $199/mo. 14-day free trial.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className} style={{ background: '#fffefb', color: '#201515', margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  )
}

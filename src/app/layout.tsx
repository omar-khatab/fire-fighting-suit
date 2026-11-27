import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Fire Fighting Suite - NFPA 13',
  description: 'NFPA 13 Fire Fighting Hydraulic Calculator',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-[#08080a] text-white antialiased">
        {children}
      </body>
    </html>
  )
}

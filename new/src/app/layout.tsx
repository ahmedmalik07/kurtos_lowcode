import './globals.css'
import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Kurtos - Delicious Chimney Cakes & Pastries',
  description: 'Experience the authentic taste of traditional chimney cakes and artisanal pastries, freshly baked with love and the finest ingredients.',
  keywords: 'kurtos, chimney cakes, pastries, bakery, islamabad, i8, desserts',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-inter`}>
        {children}
      </body>
    </html>
  )
}

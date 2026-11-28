import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono, IBM_Plex_Sans } from 'next/font/google'
import { Courier_Prime } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _courierPrime = Courier_Prime({ weight: ["400", "700"], subsets: ["latin"] });
const _ibmPlexSans = IBM_Plex_Sans({ weight: ["300", "400", "500", "600"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'White Labs — Software That Makes Life Easier',
  description: 'We design and build thoughtful, reliable software that simplifies everyday work. Custom web apps, mobile products, automation, and cloud systems crafted by White Labs.',
  keywords: ['software engineering', 'custom software', 'product design', 'workflow automation', 'web applications', 'White Labs'],
  authors: [{ name: 'White Labs' }],
  openGraph: {
    title: 'White Labs — Software That Makes Life Easier',
    description: 'We design and build thoughtful, reliable software that simplifies everyday work.',
    type: 'website',
    url: 'https://whitelabs.ai',
    siteName: 'White Labs',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'White Labs — Software That Makes Life Easier',
    description: 'We design and build thoughtful, reliable software that simplifies everyday work.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

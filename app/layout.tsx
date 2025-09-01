import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Bionoryx - AI-Powered Restaurant Management | Reduce Costs by 30%',
  description: 'Transform your restaurant operations with Bionoryx AI. Reduce costs by 30%, increase revenue by 25%, and optimize inventory, staffing, and operations with cutting-edge AI technology.',
  keywords: 'restaurant AI, restaurant management, food waste reduction, inventory optimization, staff scheduling, restaurant analytics, food service technology, restaurant automation, menu optimization, cost reduction',
  authors: [{ name: 'Bionoryx' }],
  creator: 'Bionoryx',
  publisher: 'Bionoryx',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('http://localhost:3006'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Bionoryx - AI-Powered Restaurant Management',
    description: 'Transform your restaurant with AI. Reduce costs by 30%, increase revenue by 25%. Join thousands of restaurants optimizing operations.',
    url: '/',
    siteName: 'Bionoryx',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Bionoryx Restaurant AI Dashboard',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bionoryx - AI-Powered Restaurant Management',
    description: 'Transform your restaurant with AI. Reduce costs by 30%, increase revenue by 25%.',
    images: ['/og-image.jpg'],
    creator: '@bionoryx',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-site-verification-code',
  },
  category: 'restaurant technology',
  classification: 'restaurant management software',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#000000" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="format-detection" content="telephone=no, date=no, address=no, email=no, url=no" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}

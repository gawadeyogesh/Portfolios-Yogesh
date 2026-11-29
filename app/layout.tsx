import type { Metadata, Viewport } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'
import { person, siteDescription, siteKeywords, siteUrl } from '@/lib/site'
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

// Runs before paint so the saved / system theme applies without a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`

export const metadata: Metadata = {
  // Makes every relative canonical/OG URL below resolve to an absolute one.
  metadataBase: new URL(siteUrl),

  title: {
    default: `${person.name} — ${person.jobTitle} | Portfolio`,
    // Sub-pages set just their own name; this appends the identity.
    template: `%s | ${person.name}`,
  },
  description: siteDescription,
  keywords: siteKeywords,
  applicationName: `${person.name} Portfolio`,
  authors: [{ name: person.name, url: siteUrl }],
  creator: person.name,
  publisher: person.name,
  category: 'technology',

  alternates: {
    canonical: '/',
  },

  openGraph: {
    type: 'profile',
    firstName: person.firstName,
    lastName: person.lastName,
    username: person.name,
    title: `${person.name} — ${person.jobTitle}`,
    description: siteDescription,
    url: siteUrl,
    siteName: `${person.name} — Portfolio`,
    locale: 'en_IN',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${person.name} — ${person.jobTitle}`,
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: `${person.name} — ${person.jobTitle}`,
    description: siteDescription,
    images: ['/opengraph-image'],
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

  // Paste the token from Google Search Console here to verify ownership.
  // verification: { google: 'your-google-site-verification-token' },

  appleWebApp: {
    capable: true,
    title: person.name,
    statusBarStyle: 'default',
  },

  formatDetection: {
    email: false,
    telephone: false,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0d0d0d' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <StructuredData />
      </head>
      <body>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

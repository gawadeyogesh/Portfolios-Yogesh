import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Yogesh Gavade - AI/ML & R&D Professional | Software Developer',
  description: 'AI/ML & R&D Professional | Computer Vision • Machine Learning | Published Indian Utility Patent | Java • Python • SQL • Next.js | Portfolio',
  keywords: 'AI/ML, Machine Learning, Computer Vision, R&D Professional, Software Developer, Full Stack, Patent, Java, Python, Next.js, Yogesh Gavade',
  authors: [{ name: 'Gavade Yogesh', url: 'https://gavadeyogesh.com' }],
  creator: 'Gavade Yogesh',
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
  themeColor: '#0f172a',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Gavade Yogesh" />
      </head>
      <body>
        <div className="gradient-bg" />
        {children}
      </body>
    </html>
  )
}

import './globals.css'

export const metadata = {
  metadataBase: new URL('https://nehuls.space'),
  title: 'Nehul · backend dev with opinions',
  description:
    'Backend developer and cloud infrastructure enthusiast. I build performant systems with Go, Python, and modern web frameworks, and I like problems that need first-principles thinking.',
  keywords: [
    'Nehul Jain',
    'backend developer',
    'cloud infrastructure',
    'Go developer',
    'Python developer',
    'system design',
    'Next.js developer',
    'React developer',
    'portfolio',
    'software engineer',
    'Grafieks',
  ],
  authors: [{ name: 'Nehul Jain', url: 'https://github.com/nehulbeans' }],
  creator: 'Nehul Jain',

  // Open Graph metadata for social sharing
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nehuls.space/',
    siteName: 'Nehul',
    title: 'Nehul · backend dev with opinions',
    description:
      'Backend developer and cloud infrastructure enthusiast. I build performant systems with Go, Python, and modern web frameworks.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Nehul · backend dev with opinions',
        type: 'image/png',
      },
    ],
  },

  // Twitter Card metadata
  twitter: {
    card: 'summary_large_image',
    site: '@nehuljainn',
    creator: '@nehuljainn',
    title: 'Nehul · backend dev with opinions',
    description:
      'Backend developer and cloud infrastructure enthusiast. I build performant systems with Go, Python, and modern web frameworks.',
    images: ['/og-image.png'],
  },

  // Additional metadata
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

  // Verification for search engines
  // verification: {
  //   google: 'your-google-verification-code',
  // },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Additional meta tags */}
        <meta name="theme-color" content="#FA651E" />
        <meta name="msapplication-TileColor" content="#FA651E" />
        <link rel="canonical" href="https://nehuls.space/" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}

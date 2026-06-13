import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import { PageTracker } from '@/components/analytics/page-tracker'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
})

const siteUrl = 'https://danielbuilds.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Daniel — Full Stack Developer | I Build Digital Products That Work',
  description:
    'Daniel is a full-stack developer building landing pages, e-commerce stores, booking systems, and academic projects. Fast, clean, and scalable web solutions.',
  generator: 'v0.app',
  keywords: [
    'Full Stack Developer',
    'React Developer',
    'Next.js',
    'Web Developer',
    'E-commerce',
    'Freelance Developer',
    'Daniel',
  ],
  authors: [{ name: 'Daniel' }],
  openGraph: {
    title: 'Daniel — Full Stack Developer',
    description:
      'I build digital products that actually work. Landing pages, e-commerce, booking systems & academic projects.',
    url: siteUrl,
    siteName: 'Daniel Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Daniel — Full Stack Developer',
    description: 'I build digital products that actually work.',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Daniel',
  jobTitle: 'Full Stack Developer',
  url: siteUrl,
  sameAs: [
    'https://github.com',
    'https://linkedin.com',
    'https://twitter.com',
  ],
  knowsAbout: ['React', 'Next.js', 'Node.js', 'TypeScript', 'Laravel'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark bg-background ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <PageTracker />
        <Toaster position="top-center" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

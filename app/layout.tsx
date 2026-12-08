import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import { ThemeProvider } from 'next-themes'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Aishwarya H M – AI/ML Engineer | Published Researcher | GenAI Hackathon Awardee',
  description: 'Portfolio of Aishwarya H M, AI/ML engineer and published researcher. Expertise in Python, Deep Learning, Computer Vision, NLP, and IoT. 9.81 CGPA, Intel GenAI Hackathon 2024 runner-up, Springer MAiTRI 2025 author.',
  generator: 'next.js',
  metadataBase: new URL('https://aishwarya-hm.vercel.app'), // TODO: replace with real URL
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aishwarya-hm.vercel.app',
    siteName: 'Aishwarya H M Portfolio',
    title: 'Aishwarya H M – AI/ML Engineer',
    description: 'AI/ML engineer, published researcher, and GenAI hackathon awardee.',
    images: [{ url: '/images/hero1.png', width: 1200, height: 630, alt: 'Aishwarya H M' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aishwarya H M – AI/ML Engineer',
    description: 'AI/ML engineer, published researcher, and GenAI hackathon awardee.',
    images: ['/images/hero1.png'],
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Person',
                  '@id': 'https://aishwarya-hm.vercel.app/#person', // TODO: update URL
                  name: 'Aishwarya H M',
                  jobTitle: 'AI/ML Engineer',
                  url: 'https://aishwarya-hm.vercel.app',
                  email: 'aishwaryamahesh2007@gmail.com',
                  sameAs: [
                    'https://linkedin.com/in/aishwarya-h-m-8b348725a',
                    'https://github.com/aishwarya-hm',
                    'https://orcid.org/0009-0001-0645-4420',
                    'https://medium.com/@aishugowda3007',
                  ],
                  alumniOf: {
                    '@type': 'CollegeOrUniversity',
                    name: 'Global Academy of Technology, Bengaluru',
                  },
                  knowsAbout: ['Machine Learning', 'Computer Vision', 'Deep Learning', 'NLP', 'IoT'],
                },
                {
                  '@type': 'ScholarlyArticle',
                  '@id': 'https://doi.org/10.1007/978-3-032-22827-7_40',
                  headline: 'Interactive VR and CV Based 3D Organ Visualization from CT Scans for Medical Training',
                  author: [
                    { '@type': 'Person', name: 'H. M. Aishwarya' },
                    { '@type': 'Person', name: 'T. Bindhiya' },
                    { '@type': 'Person', name: 'S. Tanisha' },
                    { '@type': 'Person', name: 'Vijaya Dalawai' },
                  ],
                  datePublished: '2026-06-02',
                  publisher: { '@type': 'Organization', name: 'Springer' },
                  url: 'https://link.springer.com/chapter/10.1007/978-3-032-22827-7_40',
                  pageStart: '421',
                  pageEnd: '436',
                },
              ],
            }),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
          <Toaster richColors position="bottom-right" />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

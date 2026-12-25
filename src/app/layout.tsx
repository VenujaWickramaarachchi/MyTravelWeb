import type { Metadata } from 'next'
import { Fraunces, Manrope } from 'next/font/google'
import Script from 'next/script'

import './globals.css'

import { getSiteSettings } from '@/lib/wordpress'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import WebMcpProvider from '@/components/WebMcpProvider'

const SITE_URL = 'https://vioralanka.com'

const fraunces = Fraunces({
  variable: '--font-fraunces',
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'TravelAgency'],
      '@id': `${SITE_URL}/#organization`,
      name: 'Viora Lanka',
      alternateName: 'Viora Lanka Travel',
      description:
        'Bespoke Sri Lankan travel agency offering curated luxury tours and itineraries — the way through the island.',
      url: SITE_URL,
      email: 'info@vioralanka.com',
      telephone: '+94770000000',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Payagala',
        addressRegion: 'Western Province',
        addressCountry: 'LK',
      },
      sameAs: [
        'https://www.instagram.com/vioralanka',
        'https://www.facebook.com/vioralanka',
        'https://www.linkedin.com/company/vioralanka',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Viora Lanka',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: 'Viora Lanka — The Way Through the Island',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()

  const title =
    settings.defaultSeoTitle ||
    'Sri Lanka Tours & Tailor-Made Holidays | Viora Lanka'
  const description =
    settings.defaultMetaDescription ||
    'Bespoke luxury travel experiences, curated tours, and private itineraries across Sri Lanka.'

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: '/',
    },
    icons: settings.favicon
      ? {
        icon: [
          { url: settings.favicon.url, sizes: '32x32', type: 'image/png' },
          { url: settings.favicon.url, sizes: '48x48', type: 'image/png' },
        ],
        apple: [{ url: settings.favicon.url, sizes: '180x180' }],
        shortcut: settings.favicon.url,
      }
      : undefined,
    openGraph: {
      title,
      description,
      url: SITE_URL,
      images: settings.defaultSocialImage?.url
        ? [{ url: settings.defaultSocialImage.url }]
        : undefined,
    },
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = await getSiteSettings()

  return (
    <html
      lang='en'
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
        {settings.googleTagManagerId && (
          <Script id='google-tag-manager' strategy='afterInteractive'>
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${settings.googleTagManagerId}');
            `}
          </Script>
        )}
      </head>

      <body className='min-h-full flex flex-col bg-paper text-ink font-sans'>
        {settings.googleTagManagerId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${settings.googleTagManagerId}`}
              height='0'
              width='0'
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        )}
        <WebMcpProvider />
        <Navbar settings={settings} />
        <div className='flex-1'>{children}</div>
        <Footer settings={settings} />
      </body>
    </html>
  )
}
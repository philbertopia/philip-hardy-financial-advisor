import type { Metadata } from 'next'
import './globals.css'
import Analytics from './components/Analytics'

export const metadata: Metadata = {
  title: {
    default: 'Philip Hardy | Financial Advisor | Northwestern Mutual | Hudson Valley',
    template: '%s | Philip Hardy Financial Advisor'
  },
  description: 'Philip Hardy, Financial Advisor at Northwestern Mutual, serving the Hudson Valley River region. Expert financial planning, quantitative trading, cryptocurrency, automated trading strategies, day trading education, and art market advisory. Schedule your free consultation today.',
  keywords: [
    'financial advisor hudson valley',
    'northwestern mutual hudson valley',
    'financial planner new york',
    'life insurance hudson valley',
    'retirement planning hudson valley',
    'investment advisor hudson valley',
    'financial advisor near me',
    'philip hardy financial advisor',
    'disability insurance hudson valley',
    'estate planning hudson valley',
    'quantitative developer',
    'algorithmic trading',
    'automated trading strategies',
    'crypto advisor',
    'cryptocurrency investment',
    'day trading education',
    'art market advisor',
    'art investment',
    'quantitative finance',
    'trading automation',
    'quantitative trading',
    'digital assets',
    'blockchain investment',
    'art collection management',
    'institutional financial advisor',
  ],
  authors: [{ name: 'Philip Hardy' }],
  creator: 'Philip Hardy',
  publisher: 'Northwestern Mutual',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.philiphardyfinancial.com',
    siteName: 'Philip Hardy Financial Advisor',
    title: 'Philip Hardy | Financial Advisor | Northwestern Mutual | Hudson Valley',
    description: 'Expert financial planning, quantitative trading, crypto, automation, and art market advisory in the Hudson Valley. Schedule your free consultation today.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Philip Hardy | Financial Advisor | Northwestern Mutual',
    description: 'Expert financial planning, quantitative trading, crypto, automation, and art market advisory in the Hudson Valley.',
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
  alternates: {
    canonical: 'https://www.philiphardyfinancial.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Structured Data for Local Business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FinancialService",
              "name": "Philip Hardy Financial Advisor",
              "@id": "https://www.philiphardyfinancial.com",
              "url": "https://www.philiphardyfinancial.com",
              "telephone": "+1-845-293-0007",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Hudson Valley",
                "addressRegion": "NY",
                "addressCountry": "US"
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday"
                ],
                "opens": "09:00",
                "closes": "17:00"
              }
            })
          }}
        />
        {/* Person Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Philip Hardy",
              "jobTitle": "Financial Advisor & Quantitative Developer",
              "worksFor": {
                "@type": "Organization",
                "name": "Northwestern Mutual"
              },
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Hudson Valley",
                "addressRegion": "NY"
              },
              "alumniOf": {
                "@type": "EducationalOrganization",
                "name": "New York Academy of Art"
              },
              "knowsAbout": [
                "Financial Planning",
                "Quantitative Trading",
                "Algorithmic Trading",
                "Cryptocurrency",
                "Art Market",
                "Day Trading",
                "Automated Trading Strategies"
              ]
            })
          }}
        />
        {/* FAQ Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "How much can I expect to pay for your products and services?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Our pricing for insurance and fees for investing are straightforward, and I'll always be upfront about them. What you pay monthly (or yearly) for our insurance solutions is determined by things like the amount of coverage you need and your age."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How is Northwestern Mutual different from others?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We'll show you a better way to money. It starts with a conversation about your life and questions about what's important to you. My expertise will help reveal blind spots and identify the opportunities that others might overlook."
                  }
                }
              ]
            })
          }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

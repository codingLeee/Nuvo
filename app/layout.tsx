import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/templates/header/Header'
import { Footer } from '@/components/templates/footer/Footer'
import localFont from 'next/font/local'
import { inter } from '@/components/common/fonts'

export const metadata: Metadata = {
  title: 'NUVO',
  description: 'NUVO',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://www.nuvosphere.io/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'NUVO Technology Ltd',
              url: 'https://www.nuvosphere.io',
              logo: 'https://www.nuvosphere.io/logo.png',
              sameAs: [
                'https://www.linkedin.com/company/nuvo-technology/',
                'https://x.com/nudex_official',
              ],
              description:
                'NUVO is an innovation-driven venture blending blockchain, AI, and data privacy to empower decentralized finance and next-gen Web3 products.',
            }),
          }}
        />
      </head>
      <body
        className={`${inter.className} antialiased`}
        suppressHydrationWarning
      >
        <main className="min-h-screen flex flex-col overflow-hidden">
          <Header />
          <div className="flex-1 pt-[78px]">{children}</div>
          <Footer />
        </main>
      </body>
    </html>
  )
}

import type React from "react"
import "@/app/globals.css"
import "@/app/basic-styles.css" // Import basic fallback styles
import { ThemeProvider } from "@/components/theme-provider"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Footer } from '@/components/footer'
import { CookieNotice } from '@/components/cookie-notice'
import { Analytics } from "@vercel/analytics/react"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Karriere Navigator by MYPEGASUS - Finden Sie Ihren idealen Karriereweg",
  description: "Entdecken Sie Ihren idealen Karriereweg mit KI-gestützter Beratung von MYPEGASUS",
  icons: {},
  openGraph: {
    title: "Karriere Navigator by MYPEGASUS", // Optional: Can be same as main title
    description: "Entdecken Sie Ihren idealen Karriereweg mit KI-gestützter Beratung von MYPEGASUS", // Optional: Can be same as main description
    url: "https://www.karriere-navigator.greple.ai/", // Replace with your actual website URL
    siteName: "Karriere Navigator", // Optional: Your site's name
    images: [
      {
        url: '/og-image.png', // Path to your image in the public folder
        width: 1200,
        height: 630,
        alt: 'Karriere Navigator Vorschau', // Descriptive alt text
      },
    ],
    locale: 'de_DE',
    type: 'website',
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1.0,
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1.0,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <div className="min-h-screen flex flex-col">
            {children}
            <Footer />
          </div>
          <CookieNotice />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

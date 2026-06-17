import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Fraunces } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LenisProvider } from "@/components/lenis-provider"
import ClickSpark from "../components/click-spark"
import "./globals.css"

const _inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const _fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
})

export const metadata: Metadata = {
  title: "Qoqer | Authentic Ethiopian Fried Biscuits",
  description:
    "Golden, crunchy, deep-fried Ethiopian qoqer biscuits made the traditional way. The perfect companion to your coffee.",
  keywords: ["qoqer", "Ethiopian biscuits", "fried snack", "kolo", "Ethiopian coffee snack", "traditional"],
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: "#E0A235",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`font-sans antialiased`}>
        <ClickSpark
          sparkColor="#E0A235"
          sparkSize={12}
          sparkRadius={20}
          sparkCount={8}
          duration={400}
          easing="ease-out"
        >
          <LenisProvider>{children}</LenisProvider>
        </ClickSpark>
        <Analytics />
      </body>
    </html>
  )
}

import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import AuthGuard from "@/components/auth-guard"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Triblink - Authentic Tribal Products",
  description:
    "Shop authentic tribal dishes with Triblink Cuisine and medicinal herbs with Triblink Arogya. Direct from tribal communities.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/triblink-logo.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/triblink-logo.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/triblink-logo.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <AuthGuard>{children}</AuthGuard>
      </body>
    </html>
  )
}

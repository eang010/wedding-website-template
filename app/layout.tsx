import type { Metadata } from "next"
import type React from "react"
import { Inter } from "next/font/google"
import "./globals.css"
import { Providers } from "./providers"
import { wedding } from "@/lib/wedding"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: `${wedding.displayName}'s Wedding`,
  description: "Join us for our special day",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

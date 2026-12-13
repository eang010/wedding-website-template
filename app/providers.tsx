"use client"

import type React from "react"
import { AudioProvider } from "@/contexts/AudioContext"
import AudioControl from "@/components/audio-control"
import Footer from "@/components/footer"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AudioProvider>
      <div className="min-h-screen flex flex-col">
        <main className="flex-grow">{children}</main>
        <Footer />
      </div>
      <AudioControl />
    </AudioProvider>
  )
}

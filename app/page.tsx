"use client"

import { useRef, useState, useEffect } from "react"
import Link from "next/link"
import CountdownTimer from "@/components/countdown-timer"
import WeddingDetails from "@/components/wedding-details"
import ImageCarousel from "@/components/image-carousel"
import WeddingFAQ from "@/components/wedding-faq"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp } from "lucide-react"
import { wedding } from "@/lib/wedding"

export default function Home() {
  const countdownRef = useRef<HTMLDivElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)

  const [showUpArrow, setShowUpArrow] = useState(false)

  const scrollToDetails = () => {
    detailsRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToCountdown = () => {
    countdownRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToGallery = () => {
    galleryRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    const handleScroll = () => setShowUpArrow(window.scrollY > 80)

    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="flex flex-col items-center">
      <div ref={countdownRef} className="relative w-full h-screen flex flex-col items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: `url('${wedding.heroImage}')`,
            backgroundBlendMode: "overlay",
            backgroundPosition: "center 52%",
          }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 text-center px-4 py-10 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-serif font-light text-white mb-4">{wedding.displayName}</h1>
          <p className="text-xl md:text-2xl text-white font-light mb-8">Save the date</p>

          <CountdownTimer targetDate={wedding.ceremony.start} />

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-babyblue-dark hover:bg-babyblue text-white">
              <Link href="/rsvp">RSVP Now</Link>
            </Button>
            <Button
              variant="outline"
              className="bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white/20"
              onClick={scrollToGallery}
            >
              View Gallery
            </Button>
          </div>
        </div>

        <div className="absolute bottom-28 left-0 right-0 flex justify-center">
          <button
            onClick={scrollToDetails}
            className="animate-bounce bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition-colors"
            aria-label="Scroll to details"
          >
            <ChevronDown className="h-6 w-6 text-white" />
          </button>
        </div>
      </div>

      <div ref={detailsRef} className="w-full relative">
        <section className="w-full py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif text-center mb-12">Our Special Day</h2>
            <WeddingDetails />
          </div>
        </section>

        <section ref={galleryRef} className="w-full py-16 px-4 bg-blue-50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif mb-8">Our Journey to 'I Do'</h2>
            <p className="text-lg text-gray-700 mb-8">{wedding.story}</p>
            <ImageCarousel />
          </div>
        </section>
        <section className="w-full py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <WeddingFAQ />
          </div>
        </section>
      </div>

      {showUpArrow && (
        <div className="fixed bottom-6 left-6 z-50">
          <button
            onClick={scrollToCountdown}
            className="animate-bounce bg-white shadow-md border border-gray-200 p-3 rounded-full hover:bg-gray-50 transition-colors"
            aria-label="Back to top"
          >
            <ChevronUp className="h-6 w-6 text-babyblue-dark" />
          </button>
        </div>
      )}
    </main>
  )
}

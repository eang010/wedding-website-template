"use client"

import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, Heart, Plus } from "lucide-react"
import { formatLongDate, formatTimeRange, wedding } from "@/lib/wedding"

export default function WeddingDetails() {
  const formatDateForCalendar = (date: Date) => {
    return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"
  }

  const createCalendarEvent = (type: "ceremony" | "solemnization") => {
    const isCeremony = type === "ceremony"
    const event = isCeremony ? wedding.ceremony : wedding.solemnization
    if (!event) return { googleUrl: "", icsUrl: "", title: "" }

    const title = isCeremony
      ? `${wedding.displayName}'s Wedding Ceremony`
      : `${wedding.displayName}'s Solemnization`
    const description = isCeremony
      ? "Join us for our wedding ceremony and celebration!"
      : "Intimate solemnization ceremony for the signing of marriage documents."
    const location = `${wedding.venue.name}, ${wedding.venue.address}`

    const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${formatDateForCalendar(event.start)}/${formatDateForCalendar(event.end)}&details=${encodeURIComponent(description)}&location=${encodeURIComponent(location)}`

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      `PRODID:-//${wedding.displayName} Wedding//Calendar Event//EN`,
      "BEGIN:VEVENT",
      `DTSTART:${formatDateForCalendar(event.start)}`,
      `DTEND:${formatDateForCalendar(event.end)}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n")

    const icsBlob = new Blob([icsContent], { type: "text/calendar" })
    const icsUrl = URL.createObjectURL(icsBlob)

    return { googleUrl, icsUrl, title }
  }

  const handleAddToCalendar = (type: "ceremony" | "solemnization") => {
    const { googleUrl, icsUrl, title } = createCalendarEvent(type)
    if (!icsUrl) return

    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent)

    if (isMobile) {
      if (isIOS) {
        const link = document.createElement("a")
        link.href = icsUrl
        link.download = `${title}.ics`
        link.click()
      } else {
        window.open(googleUrl, "_blank")
      }
    } else {
      const choice = window.confirm(
        `Add ${title} to calendar?\n\nClick OK for Google Calendar\nClick Cancel to download ICS file`,
      )

      if (choice) {
        window.open(googleUrl, "_blank")
      } else {
        const link = document.createElement("a")
        link.href = icsUrl
        link.download = `${title}.ics`
        link.click()
      }
    }

    setTimeout(() => URL.revokeObjectURL(icsUrl), 1000)
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-babyblue-light rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
        <h3 className="text-xl font-medium text-center mb-6 text-babyblue-dark">Ceremony Details</h3>

        <div className="flex gap-4 mb-6">
          <Calendar className="h-5 w-5 text-babyblue-dark mt-1" />
          <div>
            <h4 className="font-medium">Date</h4>
            <p className="text-gray-600">{formatLongDate(wedding.ceremony.start)}</p>
          </div>
        </div>

        <div className="flex gap-4 mb-6">
          <Clock className="h-5 w-5 text-babyblue-dark mt-1" />
          <div>
            <h4 className="font-medium">Time</h4>
            <p className="text-gray-600">{formatTimeRange(wedding.ceremony.start, wedding.ceremony.end)}</p>
          </div>
        </div>

        <div className="flex gap-4 mb-6">
          <MapPin className="h-5 w-5 text-babyblue-dark mt-1" />
          <div>
            <h4 className="font-medium">Location</h4>
            <p className="text-gray-600">{wedding.venue.name}</p>
            <p className="text-gray-600">{wedding.venue.address}</p>
            <Button variant="link" className="p-0 h-auto text-babyblue-dark hover:text-babyblue">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(wedding.venue.mapsQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on Google Maps
              </a>
            </Button>
          </div>
        </div>

        <div className="flex justify-center pt-4 border-t border-gray-200">
          <Button
            onClick={() => handleAddToCalendar("ceremony")}
            className="bg-babyblue-dark hover:bg-babyblue text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add to Calendar
          </Button>
        </div>
      </div>

      {wedding.solemnization && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-sm">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="h-4 w-4 text-gray-500" />
            <h4 className="font-medium text-gray-700">Pre-ceremony Event</h4>
            <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full">Optional</span>
          </div>
          <div className="text-gray-600 space-y-2">
            <p>
              <strong>Solemnization:</strong>{" "}
              {formatTimeRange(wedding.solemnization.start, wedding.solemnization.end)}
            </p>
            <p className="text-xs">
              An intimate ceremony for the signing of marriage documents. Limited seating available for those who wish
              to attend.
            </p>
          </div>
          <div className="flex justify-center mt-4 pt-3 border-t border-gray-200">
            <Button
              onClick={() => handleAddToCalendar("solemnization")}
              variant="outline"
              size="sm"
              className="text-gray-600 border-gray-300 hover:bg-gray-100"
            >
              <Plus className="h-3 w-3 mr-1" />
              Add to Calendar
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

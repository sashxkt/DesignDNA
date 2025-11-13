"use client"

import type React from "react"

import { useState } from "react"
import { LinkIcon, Zap } from "lucide-react"

interface URLInputProps {
  onSubmit: (url: string) => void
  disabled: boolean
}

export function URLInput({ onSubmit, disabled }: URLInputProps) {
  const [url, setUrl] = useState("")
  const [error, setError] = useState("")

  const validateURL = (urlString: string) => {
    try {
      const url = new URL(urlString.startsWith("http") ? urlString : `https://${urlString}`)
      return url.toString()
    } catch {
      return null
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    const validURL = validateURL(url)
    if (!validURL) {
      setError("Please enter a valid website URL")
      return
    }

    onSubmit(validURL)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative group">
        <div className="relative flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl px-6 py-4 hover:border-white/20 transition-all duration-300">
          <LinkIcon className="text-red-500 flex-shrink-0" size={20} />

          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter a website URL (e.g., example.com)"
            disabled={disabled}
            className="flex-1 bg-transparent text-white placeholder:text-gray-500 focus:outline-none text-lg"
          />

          <button
            type="submit"
            disabled={disabled}
            className="flex-shrink-0 w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg hover:shadow-red-500/50"
          >
            <Zap size={20} />
          </button>
        </div>
      </div>

      {error && <div className="text-red-400 text-sm animate-pulse">{error}</div>}
    </form>
  )
}

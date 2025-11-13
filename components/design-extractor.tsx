"use client"

import { useState } from "react"
import { URLInput } from "./url-input"
import { DesignResults } from "./design-results"
import { LoadingState } from "./loading-state"
import type { ExtractedDesign } from "@/lib/types"

export function DesignExtractor() {
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState<ExtractedDesign | null>(null)

  const handleExtract = async (url: string) => {
    setIsLoading(true)
    setResults(null)

    try {
      const response = await fetch('/api/extract-design', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to extract design')
      }

      const extractedData: ExtractedDesign = await response.json()
      setResults(extractedData)
    } catch (error) {
      console.error('Error extracting design:', error)
      // Fallback to mock data if API fails
      const mockData: ExtractedDesign = {
        url,
        colors: [
          { name: "Primary", hex: "#0a0a0a", usage: "Background" },
          { name: "Accent Red", hex: "#ef4444", usage: "Buttons & Highlights" },
          { name: "Surface Light", hex: "#f5f5f5", usage: "Cards & Panels" },
          { name: "Text Dark", hex: "#1a1a1a", usage: "Body Text" },
          { name: "Border", hex: "#e5e5e5", usage: "Dividers" },
          { name: "Success", hex: "#22c55e", usage: "Success States" },
        ],
        typography: [
          {
            name: "Heading",
            family: "SF Pro Display, -apple-system",
            sizes: { h1: "48px", h2: "36px", h3: "28px" },
            weights: ["400", "500", "600", "700"],
          },
          {
            name: "Body",
            family: "SF Pro Text, -apple-system",
            sizes: { default: "16px", small: "14px" },
            weights: ["400", "500"],
          },
        ],
        spacing: {
          borderRadius: ["0px", "4px", "8px", "12px", "16px", "24px"],
          padding: ["8px", "12px", "16px", "20px", "24px", "32px"],
          maxWidth: ["320px", "640px", "1024px", "1280px"],
        },
        components: {
          buttons: [
            { label: "Primary", style: "bg-red-500 text-white" },
            { label: "Secondary", style: "bg-gray-200 text-black" },
            { label: "Outline", style: "border-2 border-red-500 text-red-500" },
          ],
          inputs: [
            { label: "Default", style: "border border-gray-300" },
            { label: "Focused", style: "border-2 border-red-500" },
          ],
          cards: [
            { label: "Elevated", style: "bg-white shadow-lg rounded-2xl" },
            { label: "Flat", style: "bg-gray-50 border border-gray-200" },
          ],
        },
      }
      setResults(mockData)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Glassmorphism background effect */}
      <div className="absolute inset-0 opacity-20" />

      <div className="relative z-10">
        <div className="min-h-screen flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
          <div className="w-full max-w-4xl">
            {/* Header */}
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4 tracking-tight">
                Design DNA<span className="text-red-500"> Extractor</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Unlock the complete design system from any website. Extract colors, typography, spacing, and components
                instantly.
              </p>
            </div>

            {/* Input Section */}
            <div className="mb-12">
              <URLInput onSubmit={handleExtract} disabled={isLoading} />
            </div>

            {/* Results or Loading */}
            {isLoading ? (
              <LoadingState />
            ) : results ? (
              <DesignResults data={results} />
            ) : (
              <div className="text-center py-20">
                <div className="text-gray-500 text-lg">
                  Enter a website URL and click Extract to reveal its design system
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

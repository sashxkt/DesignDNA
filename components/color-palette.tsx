"use client"

import { useState } from "react"

interface ColorPaletteProps {
  colors: Array<{ name: string; hex: string; usage: string }>
}

export function ColorPalette({ colors }: ColorPaletteProps) {
  const [copiedColor, setCopiedColor] = useState<string | null>(null)

  const copyToClipboard = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopiedColor(hex)
      setTimeout(() => setCopiedColor(null), 2000)
    } catch (err) {
      console.error("Failed to copy color:", err)
    }
  }

  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-4xl p-8 hover:border-white/20 transition-all duration-300">
      <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-red-500" />
        Color Palette
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {colors.map((color) => (
          <div 
            key={color.hex} 
            className="flex flex-col items-center gap-3 group cursor-pointer"
            onClick={() => copyToClipboard(color.hex)}
          >
            <div
              className="w-24 h-24 rounded-3xl shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 border-2 border-white/10 hover:border-white/30 relative"
              style={{ backgroundColor: color.hex }}
              title={`${color.name} - ${color.hex} - Click to copy`}
            >
              {copiedColor === color.hex && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-3xl">
                  <span className="text-white text-xs font-semibold">Copied!</span>
                </div>
              )}
            </div>
            <div className="text-center">
              <div className="text-sm font-semibold text-white">{color.name}</div>
              <div className="text-xs text-gray-400 font-mono">{color.hex}</div>
              <div className="text-xs text-gray-500 mt-1">{color.usage}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

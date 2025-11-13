"use client"

import { useState } from "react"
import { Copy, Check } from "lucide-react"
import { ColorPalette } from "./color-palette"
import { TypographyCard } from "./typography-card"
import { SpacingCard } from "./spacing-card"
import { ComponentsPreview } from "./components-preview"
import type { ExtractedDesign } from "@/lib/types"

interface DesignResultsProps {
  data: ExtractedDesign
}

export function DesignResults({ data }: DesignResultsProps) {
  const [copied, setCopied] = useState<string | null>(null)

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  const generateCSS = () => {
    const colors = data.colors.map((c) => `  --${c.name.toLowerCase()}: ${c.hex};`).join("\n")
    return `:root {\n${colors}\n}`
  }

  const generateTailwindConfig = () => {
    const colors = data.colors.reduce(
      (acc, c) => {
        acc[c.name.toLowerCase()] = c.hex
        return acc
      },
      {} as Record<string, string>,
    )
    return JSON.stringify({ theme: { extend: { colors } } }, null, 2)
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Colors Found" value={data.colors.length} />
        <StatCard label="Fonts Detected" value={data.typography.length} />
        <StatCard
          label="Components"
          value={data.components.buttons.length + data.components.inputs.length + data.components.cards.length}
        />
      </div>

      {/* Design Elements */}
      <ColorPalette colors={data.colors} />
      <TypographyCard typography={data.typography} />
      <SpacingCard spacing={data.spacing} />


      {/* Export Options */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ExportButton
          label="Copy as CSS"
          onClick={() => copyToClipboard(generateCSS(), "css")}
          isCopied={copied === "css"}
        />
        <ExportButton
          label="Copy Tailwind Config"
          onClick={() => copyToClipboard(generateTailwindConfig(), "tailwind")}
          isCopied={copied === "tailwind"}
        />
        <ExportButton
          label="Download as JSON"
          onClick={() => {
            const json = JSON.stringify(data, null, 2)
            const blob = new Blob([json], { type: "application/json" })
            const url = URL.createObjectURL(blob)
            const a = document.createElement("a")
            a.href = url
            a.download = `design-system-${new Date().getTime()}.json`
            a.click()
            URL.revokeObjectURL(url)
          }}
          isCopied={false}
        />
      </div>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl px-6 py-4 text-center hover:border-white/20 transition-all duration-300 group">
      <div className="text-3xl font-bold text-red-500 group-hover:scale-110 transition-transform duration-300">
        {value}
      </div>
      <div className="text-sm text-gray-400 mt-2">{label}</div>
    </div>
  )
}

function ExportButton({ label, onClick, isCopied }: { label: string; onClick: () => void; isCopied: boolean }) {
  return (
    <button
      onClick={onClick}
      className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-red-500/50 rounded-3xl px-6 py-4 text-white font-medium transition-all duration-300 flex items-center justify-center gap-2 hover:bg-white/10 group"
    >
      {isCopied ? (
        <>
          <Check size={18} className="text-green-500" />
          <span className="text-green-500">Copied!</span>
        </>
      ) : (
        <>
          <Copy size={18} className="group-hover:text-red-500" />
          {label}
        </>
      )}
    </button>
  )
}

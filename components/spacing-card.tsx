"use client"

interface SpacingProps {
  spacing: {
    borderRadius: string[]
    padding: string[]
    maxWidth: string[]
  }
}

export function SpacingCard({ spacing }: SpacingProps) {
  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-4xl p-8 hover:border-white/20 transition-all duration-300">
      <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-red-500" />
        Spacing & Layout
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Border Radius */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-4">Border Radius</h3>
          <div className="space-y-3">
            {spacing.borderRadius.map((radius) => (
              <div key={radius} className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-500" style={{ borderRadius: radius }} />
                <span className="text-sm text-gray-300 font-mono">{radius}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Padding */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-4">Padding</h3>
          <div className="space-y-2">
            {spacing.padding.map((pad) => (
              <div
                key={pad}
                className="bg-black/30 border border-white/10 rounded-2xl px-3 py-2 text-sm text-gray-300 font-mono"
              >
                {pad}
              </div>
            ))}
          </div>
        </div>

        {/* Max Width */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-4">Container Max-Width</h3>
          <div className="space-y-2">
            {spacing.maxWidth.map((width) => (
              <div
                key={width}
                className="bg-black/30 border border-white/10 rounded-2xl px-3 py-2 text-sm text-gray-300 font-mono"
              >
                {width}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

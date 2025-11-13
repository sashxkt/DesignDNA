"use client"

interface TypographyProps {
  typography: Array<{
    name: string
    family: string
    sizes: Record<string, string>
    weights: string[]
  }>
}

export function TypographyCard({ typography }: TypographyProps) {
  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-4xl p-8 hover:border-white/20 transition-all duration-300">
      <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-red-500" />
        Typography
      </h2>

      <div className="space-y-8">
        {typography.map((font) => (
          <div key={font.name} className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">{font.name}</h3>
              <div className="text-sm text-gray-400 font-mono bg-black/30 rounded-2xl px-3 py-2 inline-block">
                {font.family}
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-300 mb-3">Sizes & Weights:</div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.entries(font.sizes).map(([key, size]) => (
                  <div
                    key={key}
                    className="bg-black/20 border border-white/10 rounded-2xl px-3 py-2"
                    style={{ fontSize: size }}
                  >
                    <div className="text-white font-medium">Aa</div>
                    <div className="text-xs text-gray-400 mt-1">{size}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-300 mb-2">Available Weights:</div>
              <div className="flex flex-wrap gap-2">
                {font.weights.map((weight) => (
                  <span
                    key={weight}
                    className="px-3 py-1 bg-red-500/20 border border-red-500/30 rounded-full text-sm text-red-300"
                  >
                    {weight}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

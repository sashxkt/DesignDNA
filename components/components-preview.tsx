"use client"

interface ComponentsProps {
  components: {
    buttons: Array<{ label: string; style: string }>
    inputs: Array<{ label: string; style: string }>
    cards: Array<{ label: string; style: string }>
  }
}

export function ComponentsPreview({ components }: ComponentsProps) {
  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-4xl p-8 hover:border-white/20 transition-all duration-300">
      <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-red-500" />
        Components
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Buttons */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-4">Buttons</h3>
          <div className="space-y-3">
            {components.buttons.map((btn) => (
              <div key={btn.label} className="space-y-2">
                <div
                  className={`px-4 py-2 rounded-xl font-medium text-center transition-all hover:scale-105 cursor-pointer ${btn.style}`}
                >
                  {btn.label}
                </div>
                <div className="text-xs text-gray-400">{btn.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-4">Input Fields</h3>
          <div className="space-y-3">
            {components.inputs.map((input) => (
              <div key={input.label} className="space-y-2">
                <input
                  type="text"
                  placeholder="Input placeholder"
                  className={`w-full px-3 py-2 rounded-xl bg-white/10 text-white placeholder:text-gray-500 ${input.style}`}
                  readOnly
                />
                <div className="text-xs text-gray-400">{input.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-4">Card Styles</h3>
          <div className="space-y-3">
            {components.cards.map((card) => (
              <div key={card.label} className="space-y-2">
                <div className={`p-4 ${card.style}`}>
                  <div className="text-sm text-gray-700 dark:text-gray-300">Sample Card Content</div>
                </div>
                <div className="text-xs text-gray-400">{card.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

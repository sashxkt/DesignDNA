"use client"

export function LoadingState() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header skeleton */}
      <div className="space-y-3">
        <div className="h-8 bg-white/10 rounded-2xl w-1/3 animate-pulse" />
        <div className="h-4 bg-white/5 rounded-lg w-2/3 animate-pulse" />
      </div>

      {/* Stats skeleton */}
      <div className="grid grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl h-24 animate-pulse" />
        ))}
      </div>

      {/* Cards skeleton */}
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl h-32 animate-pulse" />
        ))}
      </div>

      {/* Loading text */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 text-gray-400">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
            <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
          </div>
          <span>Extracting design system...</span>
        </div>
      </div>
    </div>
  )
}

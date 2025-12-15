'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen bg-gradient-fade flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-2">Error</h1>
        <p className="text-slate-400 text-lg mb-4">Something went wrong</p>
        <button
          onClick={() => reset()}
          className="px-4 py-2 bg-blue-accent text-white rounded-lg hover:bg-[#0052CC]"
        >
          Try again
        </button>
      </div>
    </div>
  )
}

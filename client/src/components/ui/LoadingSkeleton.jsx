export default function LoadingSkeleton({ type = 'card', count = 1 }) {
  const renderSkeleton = () => {
    switch (type) {
      case 'card':
        return (
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden animate-pulse">
            <div className="h-48 bg-surface-container-high" />
            <div className="p-5 space-y-4">
              <div className="flex justify-between">
                <div className="space-y-2">
                  <div className="h-5 w-32 bg-surface-container-high rounded" />
                  <div className="h-4 w-24 bg-surface-container rounded" />
                </div>
                <div className="h-8 w-20 bg-surface-container-high rounded" />
              </div>
              <div className="grid grid-cols-2 gap-4 py-3">
                <div className="h-12 bg-surface-container rounded" />
                <div className="h-12 bg-surface-container rounded" />
              </div>
              <div className="h-12 bg-surface-container-high rounded-xl" />
            </div>
          </div>
        )

      case 'list':
        return (
          <div className="flex items-center gap-4 p-4 bg-surface rounded-lg animate-pulse">
            <div className="w-16 h-16 bg-surface-container-high rounded-md" />
            <div className="flex-1 space-y-2">
              <div className="h-5 w-40 bg-surface-container-high rounded" />
              <div className="h-4 w-32 bg-surface-container rounded" />
            </div>
            <div className="space-y-2">
              <div className="h-6 w-16 bg-surface-container-high rounded-full" />
              <div className="h-4 w-12 bg-surface-container rounded" />
            </div>
          </div>
        )

      case 'profile':
        return (
          <div className="bg-surface-container-lowest rounded-xl p-8 animate-pulse">
            <div className="flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-full bg-surface-container-high mb-6" />
              <div className="h-8 w-48 bg-surface-container-high rounded mb-2" />
              <div className="h-5 w-32 bg-surface-container rounded mb-4" />
              <div className="h-8 w-24 bg-surface-container-high rounded-full" />
            </div>
            <div className="mt-8 space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-14 bg-surface-container-low rounded-lg" />
              ))}
            </div>
          </div>
        )

      case 'stats':
        return (
          <div className="p-6 bg-surface-container-low rounded-xl animate-pulse">
            <div className="h-4 w-24 bg-surface-container-high rounded mb-2" />
            <div className="h-10 w-32 bg-surface-container-high rounded" />
            <div className="h-4 w-28 bg-surface-container rounded mt-2" />
          </div>
        )

      case 'message':
        return (
          <div className="flex gap-3 max-w-[85%] animate-pulse">
            <div className="w-8 h-8 rounded-full bg-surface-container-high" />
            <div className="space-y-1">
              <div className="h-4 w-20 bg-surface-container rounded" />
              <div className="h-16 w-64 bg-surface-container-high rounded-2xl" />
              <div className="h-3 w-12 bg-surface-container rounded" />
            </div>
          </div>
        )

      default:
        return (
          <div className="h-12 bg-surface-container-high rounded animate-pulse" />
        )
    }
  }

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index}>{renderSkeleton()}</div>
      ))}
    </>
  )
}

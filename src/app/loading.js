export default function Loading() {
  return (
    <div className="w-full bg-gray-50 py-28 px-8 animate-pulse">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Skeleton header */}
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 bg-gray-200 rounded-lg w-3/4"></div>
          <div className="h-1 w-24 bg-gray-300 rounded-full"></div>
        </div>
        
        {/* Skeleton cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 space-y-3">
              <div className="h-6 bg-gray-200 rounded w-2/3"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
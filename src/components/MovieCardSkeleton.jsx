/**
 * Movie Card Skeleton Component
 * Loading placeholder for movie cards
 */
const MovieCardSkeleton = () => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg animate-pulse">
      {/* Poster Skeleton */}
      <div className="w-full h-80 bg-gray-700"></div>

      {/* Info Skeleton */}
      <div className="p-4">
        <div className="h-6 bg-gray-700 rounded mb-2"></div>
        <div className="flex items-center justify-between">
          <div className="h-4 w-16 bg-gray-700 rounded"></div>
          <div className="h-6 w-16 bg-gray-700 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default MovieCardSkeleton;

import { useNavigate } from 'react-router-dom';

/**
 * Movie Card Component
 * Displays movie information in a card format
 */
const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/movie/${movie.imdbID}`);
  };

  return (
    <div
      onClick={handleClick}
      className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
    >
      <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
        {/* Movie Poster */}
        <div className="relative overflow-hidden">
          {movie.Poster && movie.Poster !== 'N/A' ? (
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x400?text=No+Image';
              }}
            />
          ) : (
            <div className="w-full h-80 bg-gray-700 flex items-center justify-center">
              <span className="text-gray-400">No Image</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Movie Info */}
        <div className="p-4">
          <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2 group-hover:text-netflix-red transition-colors">
            {movie.Title}
          </h3>
          <div className="flex items-center justify-between text-sm text-gray-400">
            <span>{movie.Year}</span>
            <span className="px-2 py-1 bg-netflix-red rounded text-white text-xs uppercase">
              {movie.Type}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;

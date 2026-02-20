import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails } from '../services/api';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';

/**
 * Movie Details Page Component
 */
const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadMovieDetails();
  }, [id]);

  useEffect(() => {
    if (movie) {
      document.title = `${movie.Title} (${movie.Year}) - Netflix Movies`;
    }
    return () => {
      document.title = 'Netflix Movie App';
    };
  }, [movie]);

  // Format IMDb rating with stars
  const formatRating = (rating) => {
    if (!rating || rating === 'N/A') return null;
    const numRating = parseFloat(rating);
    return { rating: numRating };
  };

  // Format runtime
  const formatRuntime = (runtime) => {
    if (!runtime || runtime === 'N/A') return null;
    return runtime.replace(' min', '');
  };

  const loadMovieDetails = async () => {
    if (!id) {
      setError('Invalid movie ID');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await getMovieDetails(id);
      setMovie(data);
    } catch (err) {
      setError(err.message || 'Failed to load movie details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-netflix-black">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-netflix-black">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="inline-block p-4 bg-red-900/50 border border-red-700 rounded-lg mb-4">
              <p className="text-red-400">{error}</p>
            </div>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-2 bg-netflix-red hover:bg-red-700 text-white rounded transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return null;
  }

  const ratingInfo = formatRating(movie.imdbRating);
  const runtime = formatRuntime(movie.Runtime);

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar />

      {/* Hero Section with Background */}
      <div className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden">
        {/* Background Image */}
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${movie.Poster})`,
              filter: 'brightness(0.3) blur(2px)',
            }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-netflix-black to-netflix-black" />
        )}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-netflix-black via-transparent to-netflix-black" />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 h-full flex items-end pb-12 md:pb-16">
          <div className="max-w-7xl w-full">
            <button
              onClick={() => navigate('/dashboard')}
              className="mb-6 flex items-center text-white hover:text-gray-300 transition-colors group"
            >
              <svg
                className="w-6 h-6 mr-2 group-hover:-translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <span className="font-medium">Back to Dashboard</span>
            </button>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Poster */}
              <div className="flex-shrink-0 w-full md:w-80 lg:w-96">
                {movie.Poster && movie.Poster !== 'N/A' ? (
                  <img
                    src={movie.Poster}
                    alt={movie.Title}
                    className="w-full rounded-lg shadow-2xl border-4 border-gray-800"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x600?text=No+Image';
                    }}
                  />
                ) : (
                  <div className="w-full aspect-[2/3] bg-gray-800 rounded-lg flex items-center justify-center border-4 border-gray-700">
                    <span className="text-gray-400 text-lg">No Image Available</span>
                  </div>
                )}
              </div>

              {/* Movie Info */}
              <div className="flex-1 text-white">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg">
                  {movie.Title}
                </h1>

                {/* Meta Information */}
                <div className="flex flex-wrap items-center gap-3 mb-4 text-lg">
                  {movie.Year && (
                    <span className="font-semibold text-gray-300">{movie.Year}</span>
                  )}
                  {movie.Rated && movie.Rated !== 'N/A' && (
                    <span className="px-3 py-1 bg-gray-800/80 rounded border border-gray-700 text-sm">
                      {movie.Rated}
                    </span>
                  )}
                  {runtime && (
                    <span className="text-gray-400">
                      <svg
                        className="w-5 h-5 inline mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {runtime} min
                    </span>
                  )}
                  {movie.Type && (
                    <span className="px-3 py-1 bg-netflix-red rounded text-sm font-semibold uppercase">
                      {movie.Type}
                    </span>
                  )}
                </div>

                {/* IMDb Rating */}
                {ratingInfo && (
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex items-center gap-1">
                      <svg className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-2xl font-bold text-white">{ratingInfo.rating}</span>
                      <span className="text-gray-400 text-sm">/10</span>
                    </div>
                    {movie.imdbVotes && movie.imdbVotes !== 'N/A' && (
                      <span className="text-gray-400">
                        ({movie.imdbVotes.replace(/,/g, '')} votes)
                      </span>
                    )}
                    {movie.imdbID && (
                      <a
                        href={`https://www.imdb.com/title/${movie.imdbID}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-netflix-red hover:text-red-600 text-sm font-medium flex items-center gap-1 transition-colors"
                      >
                        View on IMDb
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>
                )}

                {/* Genre Tags */}
                {movie.Genre && movie.Genre !== 'N/A' && (
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {movie.Genre.split(',').map((genre, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/20 hover:bg-white/20 transition-colors"
                        >
                          {genre.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Plot */}
                {movie.Plot && movie.Plot !== 'N/A' && (
                  <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-3">Overview</h2>
                    <p className="text-gray-300 leading-relaxed text-lg max-w-3xl">{movie.Plot}</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 mt-6">
                  <button className="px-8 py-3 bg-netflix-red hover:bg-red-700 text-white font-semibold rounded-lg transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                    Watch Trailer
                  </button>
                  <button className="px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-lg transition-all duration-200 border border-white/20 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    Add to Favorites
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Cast & Crew */}
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-6 border border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-6">Cast & Crew</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {movie.Director && movie.Director !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wide">
                        Director
                      </h3>
                      <p className="text-white text-lg">{movie.Director}</p>
                    </div>
                  )}
                  {movie.Actors && movie.Actors !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wide">
                        Cast
                      </h3>
                      <p className="text-white text-lg leading-relaxed">{movie.Actors}</p>
                    </div>
                  )}
                  {movie.Writer && movie.Writer !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wide">
                        Writer
                      </h3>
                      <p className="text-white text-lg">{movie.Writer}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Additional Information */}
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-6 border border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-6">Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {movie.Released && movie.Released !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-1 uppercase tracking-wide">
                        Release Date
                      </h3>
                      <p className="text-white">{movie.Released}</p>
                    </div>
                  )}
                  {movie.Language && movie.Language !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-1 uppercase tracking-wide">
                        Language
                      </h3>
                      <p className="text-white">{movie.Language}</p>
                    </div>
                  )}
                  {movie.Country && movie.Country !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-1 uppercase tracking-wide">
                        Country
                      </h3>
                      <p className="text-white">{movie.Country}</p>
                    </div>
                  )}
                  {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-1 uppercase tracking-wide">
                        Box Office
                      </h3>
                      <p className="text-white font-semibold text-green-400">{movie.BoxOffice}</p>
                    </div>
                  )}
                  {movie.Production && movie.Production !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-1 uppercase tracking-wide">
                        Production
                      </h3>
                      <p className="text-white">{movie.Production}</p>
                    </div>
                  )}
                  {movie.DVD && movie.DVD !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-1 uppercase tracking-wide">
                        DVD Release
                      </h3>
                      <p className="text-white">{movie.DVD}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Ratings */}
              {movie.Ratings && movie.Ratings.length > 0 && (
                <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-6 border border-gray-800">
                  <h2 className="text-2xl font-bold text-white mb-6">Ratings</h2>
                  <div className="space-y-4">
                    {movie.Ratings.map((rating, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                        <span className="text-white font-medium">{rating.Source}</span>
                        <span className="text-netflix-red font-bold text-lg">{rating.Value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Awards */}
              {movie.Awards && movie.Awards !== 'N/A' && (
                <div className="bg-gradient-to-r from-yellow-900/20 to-yellow-800/20 backdrop-blur-sm rounded-lg p-6 border border-yellow-800/30">
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                    <svg className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    Awards
                  </h2>
                  <p className="text-yellow-200 text-lg">{movie.Awards}</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-6 border border-gray-800 sticky top-24">
                <h3 className="text-xl font-bold text-white mb-4">Quick Info</h3>
                <div className="space-y-4">
                  {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                    <div>
                      <p className="text-sm text-gray-400 mb-1">IMDb Rating</p>
                      <p className="text-2xl font-bold text-white">{movie.imdbRating}/10</p>
                    </div>
                  )}
                  {movie.Metascore && movie.Metascore !== 'N/A' && (
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Metascore</p>
                      <p className="text-2xl font-bold text-green-400">{movie.Metascore}</p>
                    </div>
                  )}
                  {runtime && (
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Runtime</p>
                      <p className="text-xl font-semibold text-white">{runtime} minutes</p>
                    </div>
                  )}
                  {movie.Rated && movie.Rated !== 'N/A' && (
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Rated</p>
                      <p className="text-xl font-semibold text-white">{movie.Rated}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;

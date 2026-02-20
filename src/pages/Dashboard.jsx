import { useState, useEffect, useCallback } from 'react';
import { searchMovies } from '../services/api';
import { DEFAULT_SEARCH_TERM } from '../utils/constants';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import MovieCardSkeleton from '../components/MovieCardSkeleton';

/**
 * Dashboard Page Component
 */
const Dashboard = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState(DEFAULT_SEARCH_TERM);

  useEffect(() => {
    loadMovies(DEFAULT_SEARCH_TERM);
  }, []);

  const loadMovies = useCallback(async (term) => {
    const searchTermToUse = term?.trim() ? term.trim() : DEFAULT_SEARCH_TERM;
    setLoading(true);
    setError('');

    try {
      const data = await searchMovies(searchTermToUse);
      if (data.Search && data.Search.length > 0) {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError('No movies found. Try a different search term.');
      }
    } catch (err) {
      setError(err.message || 'Failed to load movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = useCallback(
    (term) => {
      const displayTerm = term?.trim() || DEFAULT_SEARCH_TERM;
      setSearchTerm(displayTerm);
      loadMovies(term);
    },
    [loadMovies]
  );

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} placeholder="Search for movies..." />
        </div>

        {loading && (
          <div className="mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {[...Array(10)].map((_, index) => (
                <MovieCardSkeleton key={index} />
              ))}
            </div>
          </div>
        )}

        {error && !loading && (
          <div className="text-center py-12">
            <div className="inline-block p-4 bg-red-900/50 border border-red-700 rounded-lg">
              <p className="text-red-400">{error}</p>
            </div>
          </div>
        )}

        {!loading && !error && movies.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-white">
              {searchTerm === DEFAULT_SEARCH_TERM
                ? 'Popular Movies'
                : `Search Results for "${searchTerm}"`}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
          </div>
        )}

        {!loading && !error && movies.length === 0 && searchTerm && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No movies found. Try searching for something else.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

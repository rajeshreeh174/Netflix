import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../utils/constants';

/**
 * 404 Not Found Page Component
 */
const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-netflix-black flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-netflix-red mb-4">404</h1>
        <h2 className="text-3xl font-semibold text-white mb-4">Page Not Found</h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <button
          onClick={() => navigate(ROUTES.DASHBOARD)}
          className="px-8 py-3 bg-netflix-red hover:bg-red-700 text-white font-semibold rounded-lg transition-colors duration-200"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};

export default NotFound;

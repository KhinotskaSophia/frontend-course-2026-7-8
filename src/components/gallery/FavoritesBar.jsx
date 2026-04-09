import { Link, useLocation } from 'react-router-dom';
import { useFavorites } from '../../hooks/useFavorites';

const FavoritesBar = () => {
  const { favorites } = useFavorites();
  const location = useLocation();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-8 flex justify-between items-center">
      <div className="flex gap-4">
        <Link 
          to="/" 
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${location.pathname === '/' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
        >
          Уся галерея
        </Link>
        <Link 
          to="/favorites" 
          className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${location.pathname === '/favorites' ? 'bg-red-50 text-red-700' : 'text-gray-600 hover:bg-gray-50'}`}
        >
          <span>Улюблені</span>
          {favorites.length > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {favorites.length}
            </span>
          )}
        </Link>
      </div>

      <Link 
        to="/admin" 
        className="text-sm font-medium text-gray-400 hover:text-gray-800 transition-colors"
      >
        Панель Адміністратора →
      </Link>
    </div>
  );
};

export default FavoritesBar;
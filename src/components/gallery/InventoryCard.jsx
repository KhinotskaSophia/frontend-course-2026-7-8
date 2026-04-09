import { useFavorites } from '../../hooks/useFavorites';

const InventoryCard = ({ item, onClick }) => {
  const { toggleFavorite, isFavorite } = useFavorites();
  const isFav = isFavorite(item.id);

  const handleFavoriteClick = (e) => {
    e.stopPropagation(); // Запобігаємо відкриттю модалки при кліку на серце
    toggleFavorite(item.id);
  };

  return (
    <div 
      onClick={() => onClick(item)}
      className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 overflow-hidden flex flex-col h-full"
    >
      {/* Кнопка "Улюблене" */}
      <button
        onClick={handleFavoriteClick}
        className="absolute top-3 right-3 z-10 p-2.5 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:scale-110 transition-transform active:scale-95"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill={isFav ? "#ef4444" : "none"} 
          stroke={isFav ? "#ef4444" : "currentColor"} 
          strokeWidth="2" 
          className="w-5 h-5 transition-colors"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      </button>

      {/* Зображення з Zoom-ефектом при наведенні */}
      <div className="aspect-[4/3] w-full overflow-hidden bg-gray-50">
        <img 
          src={item.photo_url || 'https://via.placeholder.com/400x300?text=Немає+фото'} 
          alt={item.inventory_name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
        />
      </div>

      {/* Назва */}
      <div className="p-5 flex-grow flex items-center justify-center">
        <h3 className="text-lg font-semibold text-gray-800 text-center line-clamp-2">
          {item.inventory_name}
        </h3>
      </div>
    </div>
  );
};

export default InventoryCard;
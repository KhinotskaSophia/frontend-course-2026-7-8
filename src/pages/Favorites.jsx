import { useEffect } from 'react';
import { useInventory } from '../store/InventoryContext';
import { useFavorites } from '../hooks/useFavorites';
import InventoryGallery from '../components/gallery/InventoryGallery';
import FavoritesBar from '../components/gallery/FavoritesBar';

const Favorites = () => {
  const { items, loading, error, fetchItems } = useInventory();
  const { favorites } = useFavorites();

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  // Фільтруємо товари, залишаючи тільки ті, ID яких є в масиві favorites
  const favoriteItems = items.filter(item => favorites.includes(item.id));

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
          Мої улюблені <span className="text-red-500">❤️</span>
        </h1>
        <p className="text-gray-500 mt-2">Ваші збережені позиції для швидкого доступу</p>
      </div>

      <FavoritesBar />

      <InventoryGallery 
        items={favoriteItems} 
        loading={loading} 
        error={error} 
        emptyMessage="Ви ще не додали жодного предмета до улюблених. Натисніть на сердечко на картці товару в галереї!"
      />
    </div>
  );
};

export default Favorites;
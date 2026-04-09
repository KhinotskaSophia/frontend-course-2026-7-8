import { useEffect } from 'react';
import { useInventory } from '../store/InventoryContext';
import InventoryGallery from '../components/gallery/InventoryGallery';
import FavoritesBar from '../components/gallery/FavoritesBar';

const Gallery = () => {
  // Використовуємо наш контекст з Лаб 7 для отримання даних
  const { items, loading, error, fetchItems } = useInventory();

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Галерея Інвентарю</h1>
        <p className="text-gray-500 mt-2">Ознайомтесь з нашим асортиментом</p>
      </div>

      <FavoritesBar />

      <InventoryGallery 
        items={items} 
        loading={loading} 
        error={error} 
      />
    </div>
  );
};

export default Gallery;
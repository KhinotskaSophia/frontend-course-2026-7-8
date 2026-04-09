import { useState } from 'react';
import InventoryCard from './InventoryCard';
import InventoryQuickView from './InventoryQuickView';

const SkeletonCard = () => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-pulse">
    <div className="aspect-[4/3] bg-gray-200"></div>
    <div className="p-5 flex justify-center">
      <div className="h-6 bg-gray-200 rounded w-3/4"></div>
    </div>
  </div>
);

const InventoryGallery = ({ items, loading, error, emptyMessage = "Немає доступних позицій." }) => {
  const [selectedItem, setSelectedItem] = useState(null);

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 mb-2 text-xl font-semibold">Халепа!</p>
        <p className="text-gray-500">{error}</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="text-center py-24 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
        <div className="text-4xl mb-4">📦</div>
        <h3 className="text-lg font-semibold text-gray-700 mb-1">Тут порожньо</h3>
        <p className="text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map(item => (
          <InventoryCard 
            key={item.id} 
            item={item} 
            onClick={setSelectedItem} 
          />
        ))}
      </div>

      {selectedItem && (
        <InventoryQuickView 
          item={selectedItem} 
          onClose={() => setSelectedItem(null)} 
        />
      )}
    </>
  );
};

export default InventoryGallery;
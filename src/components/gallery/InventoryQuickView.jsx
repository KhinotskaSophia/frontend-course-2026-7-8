import { useEffect } from 'react';

const InventoryQuickView = ({ item, onClose }) => {
  // Блокуємо скрол фону при відкритому модальному вікні
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Затемнений фон з ефектом розмиття */}
      <div 
        className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Сама картка Quick View */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden animate-in fade-in zoom-in duration-300">
        
        {/* Кнопка закриття */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-gray-100 rounded-full text-gray-800 transition-colors shadow-sm backdrop-blur-md"
        >
          ✕
        </button>

        {/* Зображення */}
        <div className="w-full md:w-1/2 h-64 md:h-auto bg-gray-100">
          <img 
            src={item.photo_url || 'https://via.placeholder.com/600x600?text=Немає+фото'} 
            alt={item.inventory_name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Деталі */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">Швидкий перегляд</span>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{item.inventory_name}</h2>
          
          <div className="flex-grow">
            <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-2">Опис</h4>
            <p className="text-gray-600 leading-relaxed">
              {item.description || "Опис для цього предмета відсутній."}
            </p>
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="text-xs text-gray-400">ID Позиції: #{item.id}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryQuickView;
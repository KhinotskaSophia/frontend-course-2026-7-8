import { useState, useEffect } from 'react';

export const useFavorites = () => {
  // Ініціалізуємо стан даними з localStorage (якщо вони там є)
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('inventory_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Помилка читання localStorage:', error);
      return [];
    }
  });

  // Записуємо в localStorage при кожній зміні стану
  useEffect(() => {
    localStorage.setItem('inventory_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites((prev) => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  const isFavorite = (id) => favorites.includes(id);

  return { favorites, toggleFavorite, isFavorite };
};
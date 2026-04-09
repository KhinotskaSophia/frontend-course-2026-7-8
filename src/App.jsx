import { BrowserRouter, Routes, Route } from 'react-router-dom';
// Імпорти з Лаб 7
import AdminInventory from './pages/AdminInventory';
import AdminInventoryCreate from './pages/AdminInventoryCreate';
import AdminInventoryEdit from './pages/AdminInventoryEdit';
import AdminInventoryDetails from './pages/AdminInventoryDetails';
// Нові імпорти з Лаб 8
import Gallery from './pages/Gallery';
import Favorites from './pages/Favorites';

function App() {
  return (
    <BrowserRouter>
      {/* Трохи розширили max-w для галереї, щоб було більше місця */}
      <div className="min-h-screen bg-gray-50 w-full font-sans">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          <Routes>
            {/* Користувацька частина (Лаб 8) */}
            <Route path="/" element={<Gallery />} />
            <Route path="/favorites" element={<Favorites />} />

            {/* Адміністративна частина (Лаб 7) */}
            <Route path="/admin" element={<AdminInventory />} />
            <Route path="/admin/create" element={<AdminInventoryCreate />} />
            <Route path="/admin/edit/:id" element={<AdminInventoryEdit />} />
            <Route path="/admin/details/:id" element={<AdminInventoryDetails />} />
            
            <Route path="*" element={
              <div className="text-center py-20">
                <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
                <p className="text-xl text-gray-600">Сторінку не знайдено</p>
              </div>
            } />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
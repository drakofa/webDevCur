import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';

import Home from './pages/Home';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';
import CreateProductPage from './pages/CreateProductPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ModeratorPanel from './pages/ModeratorPanel';

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogin = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        {/* Главная страница */}
        <Route path="/" element={<Home user={user} onLogout={handleLogout} />} />

        {/* Страница авторизации */}
        <Route 
          path="/auth" 
          element={user ? <Navigate to="/" replace /> : <AuthPage onLogin={handleLogin} />} 
        />

        {/* Профиль пользователя */}
        <Route path="/profile/:id" element={<ProfilePage user={user} onLogout={handleLogout} />} />

        {/* Страница создания товара */}
        <Route 
          path="/products/create" 
          element={user ? <CreateProductPage user={user} onLogout={handleLogout} /> : <Navigate to="/auth" replace />} 
        />

        {/* Детальная страница товара */}
        <Route path="/products/:id" element={<ProductDetailPage user={user} onLogout={handleLogout} />} />

        {/* Панель модератора */}
        <Route 
          path="/moderator" 
          element={user && user.role === 3 ? <ModeratorPanel user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} 
        />

        {/* Запасной роут (СТРОГО В САМОМ КОНЦЕ!) */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
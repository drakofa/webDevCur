import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

import Home from './pages/Home';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';
import CreateProductPage from './pages/CreateProductPage';


function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // // Загружаем пользователя из localStorage при старте
  // useEffect(() => {
  //   const savedUser = localStorage.getItem('user');
  //   if (savedUser) {
  //     setUser(JSON.parse(savedUser));
  //   }
  // }, []);

  // Логин
  const handleLogin = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  // Логаут
  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        {/* Главная страница */}
        <Route 
          path="/" 
          element={<Home user={user} onLogout={handleLogout} />} 
        />

        {/* Страница авторизации */}
        <Route 
          path="/auth" 
          element={
            user 
              ? <Navigate to="/" replace /> 
              : <AuthPage onLogin={handleLogin} />
          } 
        />

        {/* Профиль пользователя */}
        <Route 
           path="/profile/:id" 
           element={<ProfilePage user={user} onLogout={handleLogout} />} 
        />

        {/* Страница создания товара (ТЕПЕРЬ ОНА ТУТ) */}
        <Route 
          path="/products/create" 
          element={
            user 
              ? <CreateProductPage user={user} onLogout={handleLogout} /> 
              : <Navigate to="/auth" replace />
          } 
        />

        {/* Запасной роут: если адрес не найден, перенаправляем на главную */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
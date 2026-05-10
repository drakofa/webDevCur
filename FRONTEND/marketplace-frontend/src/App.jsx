import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

import Home from './pages/Home';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  const [user, setUser] = useState(null);

  // Загружаем пользователя из localStorage при старте
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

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
        <Route 
          path="/" 
          element={<Home user={user} onLogout={handleLogout} />} 
        />

        <Route 
          path="/auth" 
          element={
            user 
              ? <Navigate to="/" /> 
              : <AuthPage onLogin={handleLogin} />
          } 
        />

        <Route 
           path="/profile/:id" 
           element={<ProfilePage user={user} onLogout={handleLogout} />} 
        />
      </Routes>
    </Router>
  );
}

export default App;
import React, { useState } from 'react' // Добавили useState
import Auth from './components/Auth';

function App() {
  const [user, setUser] = useState(null); // Тут будем хранить данные юзера

  // Состояние: показывать форму входа или главную страницу
  const [showAuth, setShowAuth] = useState(false);


  // Функция, которую мы передадим в компонент Auth
  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setShowAuth(false);
  };

  const products = [
    { id: 1, title: 'iPhone 15 Pro', price: 100000, category: 'Электроника', image: 'https://via.placeholder.com/200' },
    { id: 2, title: 'Велосипед горный', price: 25000, category: 'Спорт', image: 'https://via.placeholder.com/200' },
    { id: 3, title: 'Кожаная куртка', price: 5000, category: 'Одежда', image: 'https://via.placeholder.com/200' },
    { id: 4, title: 'Гитара акустическая', price: 12000, category: 'Музыка', image: 'https://via.placeholder.com/200' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Шапка сайта */}
      <header className="bg-white shadow-sm p-4 mb-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          {/* Клик по логотипу возвращает на главную */}
          <h1 
            className="text-2xl font-bold text-blue-600 cursor-pointer" 
            onClick={() => setShowAuth(false)}
          >
            Marketplace
          </h1>
          <div className="flex gap-4">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Разместить объявление
            </button>
            {/* Кнопка "Вход" теперь переключает экран */}
            <button 
              className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
              onClick={() => setShowAuth(true)}
            >
              Вход
            </button>
          </div>
        </div>
      </header>

      {/* Основной контент */}
      <main className="max-w-6xl mx-auto px-4">
        {/* Условие: если showAuth = true, показываем форму, иначе — товары */}
        {showAuth ? (
          <Auth />
        ) : (
          <>
            <h2 className="text-xl font-semibold mb-4">Рекомендации для вас</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer">
                  <img src={product.image} alt={product.title} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="text-lg font-medium text-gray-800 truncate">{product.title}</h3>
                    <p className="text-xl font-bold text-black mt-1">{product.price.toLocaleString()} ₽</p>
                    <p className="text-sm text-gray-500 mt-2">{product.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default App;
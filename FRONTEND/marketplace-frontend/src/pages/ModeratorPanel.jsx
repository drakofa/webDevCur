import { useState, useEffect } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';

function ModeratorPanel({ user, onLogout }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('products'); // 'products' или 'reports'

  // Загружаем все товары для модерации
  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/products/moderator-all');
      setProducts(res.data);
    } catch (e) {
      console.error("Ошибка загрузки товаров модератором:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Функция блокировки товара / смены статуса
  const handleBlockProduct = async (productId, targetStatusId, statusName) => {
    if (window.confirm(`Вы уверены, что хотите перевести объявление в статус "${statusName}"?`)) {
      try {
        // Поменяли эндпоинт на /status в соответствии с обновленным контроллером
        await axios.put(`http://localhost:8080/api/products/${productId}/status?statusId=${targetStatusId}`);
        
        // Обновляем статус в стейте, чтобы интерфейс мгновенно перерисовывался
        setProducts(products.map(p => 
          p.id === productId ? { ...p, status: { id: targetStatusId, name: statusName } } : p
        ));
        
        alert("Статус объявления успешно изменен.");
      } catch (e) {
        console.error("Ошибка при изменении статуса:", e);
        alert("Ошибка при изменении статуса товара.");
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header user={user} onLogout={onLogout} />

      <main className="flex-grow max-w-7xl mx-auto w-full p-6">
        <h1 className="text-3xl font-bold text-gray-950 mb-6">Панель модератора</h1>

        {/* Переключатель вкладок */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeTab === 'products' ? 'bg-red-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-200'
            }`}
          >
            Все объявления ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeTab === 'reports' ? 'bg-red-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-200'
            }`}
          >
            Жалобы (В разработке)
          </button>
        </div>

        {/* Контент вкладки «Все объявления» */}
        {loading ? (
          <p className="text-xl text-center py-10">Загрузка данных...</p>
        ) : activeTab === 'products' ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-400 text-sm uppercase">
                  <th className="p-4">ID</th>
                  <th className="p-4">Фото</th>
                  <th className="p-4">Название</th>
                  <th className="p-4">Продавец</th>
                  <th className="p-4">Цена</th>
                  <th className="p-4">Статус</th>
                  <th className="p-4 text-right">Действия</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50 transition">
                    <td className="p-4 font-mono text-gray-500">{p.id}</td>
                    <td className="p-4">
                      <div className="w-12 h-12 rounded overflow-hidden bg-gray-100">
                        <img
                          src={p.photos && p.photos.length > 0 
                            ? `http://localhost:8080/images/${p.photos[0].fileName}` 
                            : 'https://via.placeholder.com/150'}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="p-4 font-medium text-gray-900">
                      <a href={`/products/${p.id}`} target="_blank" rel="noreferrer" className="hover:underline text-blue-600">
                        {p.title}
                      </a>
                    </td>
                    <td className="p-4 text-gray-600">
                      {p.owner?.nickname || p.owner?.email || 'Неизвестен'}
                    </td>
                    <td className="p-4 font-bold">{p.price?.toLocaleString()} ₽</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 text-xs rounded-full font-semibold ${
                        p.status?.id === 1 ? 'bg-green-100 text-green-800' :
                        p.status?.id === 4 ? 'bg-gray-100 text-gray-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {p.status?.name || 'Неизвестно'}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      {p.status?.id === 1 ? (
                        <>
                          <button
                            onClick={() => handleBlockProduct(p.id, 5, 'Заблокировано (Нарушение)')}
                            className="bg-amber-100 text-amber-700 hover:bg-amber-600 hover:text-white px-2 py-1 rounded transition text-xs font-medium"
                          >
                            Бан: Правила
                          </button>
                          <button
                            onClick={() => handleBlockProduct(p.id, 6, 'Заблокировано (Закон)')}
                            className="bg-red-100 text-red-600 hover:bg-red-600 hover:text-white px-2 py-1 rounded transition text-xs font-medium"
                          >
                            Бан: Закон
                          </button>
                        </>
                      ) : (
                        <span className="text-gray-400 italic text-xs">Промодерировано</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {products.length === 0 && (
              <p className="p-8 text-center text-gray-400">Объявлений пока нет</p>
            )}
          </div>
        ) : (
          <div className="bg-white p-8 rounded-xl text-center text-gray-400 border border-gray-200">
            Здесь будет список жалоб от пользователей на объявления.
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default ModeratorPanel;
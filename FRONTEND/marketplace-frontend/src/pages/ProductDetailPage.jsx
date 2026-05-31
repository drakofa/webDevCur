import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import noImage from '../assets/qqqq.jpg'; // Твоя заглушка

function ProductDetailPage({ user, onLogout }) {
  const { id } = useParams(); // Получаем id товара из ссылки
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activePhoto, setActivePhoto] = useState(0); // Индекс активного фото в галерее

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/api/products/${id}`);
        setProduct(res.data);
      } catch (e) {
        console.error("Ошибка при загрузке товара:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header user={user} onLogout={onLogout} />
        <main className="flex-grow flex items-center justify-center">
          <p className="text-xl">Загрузка товара...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header user={user} onLogout={onLogout} />
        <main className="flex-grow flex items-center justify-center">
          <p className="text-xl text-red-500">Товар не найден</p>
        </main>
        <Footer />
      </div>
    );
  }

  // Проверяем наличие фотографий
  const hasPhotos = product.photos && product.photos.length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header user={user} onLogout={onLogout} />

      <main className="flex-grow max-w-6xl mx-auto w-full p-6">
        {/* Кнопка Назад */}
        <Link to="/" className="text-gray-500 hover:text-black inline-flex items-center mb-6 transition">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Назад к объявлениям
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* ЛЕВАЯ КОЛОНКА: ГАЛЕРЕЯ ФОТОГРАФИЙ */}
          <div className="flex flex-col gap-4">
            <div className="w-full h-96 bg-gray-100 rounded-xl overflow-hidden relative border border-gray-200">
              <img
                src={hasPhotos 
                  ? `http://localhost:8080/images/${product.photos[activePhoto].fileName}` 
                  : noImage
                }
                alt={product.title}
                className="w-full h-full object-contain"
                onError={(e) => { e.target.src = noImage; }}
              />
              <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow">
                {product.status?.name || 'Активно'}
              </div>
            </div>

            {/* Миниатюры (если фото больше одного) */}
            {hasPhotos && product.photos.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {product.photos.map((photo, index) => (
                  <button
                    key={photo.id}
                    onClick={() => setActivePhoto(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition flex-shrink-0 ${
                      activePhoto === index ? 'border-red-500 shadow-sm' : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <img
                      src={`http://localhost:8080/images/${photo.fileName}`}
                      alt=""
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.src = noImage; }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ПРАВАЯ КОЛОНКА: ИНФОРМАЦИЯ О ТОВАРЕ */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-sm text-gray-400 block mb-1">
                {product.category?.name || 'Без категории'}
              </span>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.title}</h1>
              
              <div className="text-3xl font-extrabold text-black mb-6">
                {product.price?.toLocaleString()} ₽
              </div>

              <div className="border-t border-b border-gray-100 py-4 mb-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Способ доставки:</span>
                  <span className="font-medium text-gray-800">{product.deliveryMethod?.name || 'Самовывоз'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Продавец:</span>
                  <Link to={`/profile/${product.owner?.id}`} className="font-medium text-red-600 hover:underline">
                    {product.owner?.nickname || 'Не указан'}
                  </Link>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Описание</h3>
                <p className="text-gray-600 whitespace-pre-line leading-relaxed">{product.description}</p>
              </div>
            </div>

            {/* Кнопка действия для покупателя */}
            <div className="mt-6">
              <button 
                onClick={() => alert(`Связь с продавцом: ${product.owner?.email || 'email не указан'}`)}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Показать контакты продавца
              </button>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ProductDetailPage;
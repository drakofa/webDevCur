import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Принимаем текущего авторизованного пользователя, чтобы проверить доступ
function CreateProductPage({ user, onLogout }) {
  const navigate = useNavigate();

  // Редирект на авторизацию, если незалогиненный пользователь пытается зайти
  useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  // Состояние полей формы
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [statusId, setStatusId] = useState('');
  const [deliveryMethodId, setDeliveryMethodId] = useState('');
  const [photos, setPhotos] = useState([]);

  // Списки для выпадающих меню (подгрузим с бэкенда)
  const [categories, setCategories] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [deliveryMethods, setDeliveryMethods] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  // Подгружаем справочники при монтировании страницы
  useEffect(() => {
    const fetchFormData = async () => {
      try {
        
        // Замени эндпоинты на свои реальные, если они отличаются
        const [catRes, statRes, delRes] = await Promise.all([
          axios.get('http://localhost:8080/api/categories'),
          axios.get('http://localhost:8080/api/statuses'),
          axios.get('http://localhost:8080/api/delivery-methods')
        ]);
        setCategories(catRes.data);
        setStatuses(statRes.data);
        setDeliveryMethods(delRes.data);
      } catch (e) {
        console.error('Ошибка загрузки справочников:', e);
      }
    };

    if (user) {
      fetchFormData();
    }
  }, [user]);

  const handleFileChange = (e) => {
    setPhotos(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Данные для DTO
    const productData = {
      title,
      description,
      price: parseFloat(price),
      categoryId: parseInt(categoryId),
      statusId: parseInt(statusId),
      deliveryMethodId: parseInt(deliveryMethodId)
    };

    const formData = new FormData();
    
    // Передаем JSON-данные как Blob с указанием типа
    formData.append(
      'product',
      new Blob([JSON.stringify(productData)], { type: 'application/json' })
    );

    // Добавляем файлы
    photos.forEach((photo) => {
      formData.append('photos', photo);
    });

    try {
      await axios.post('http://localhost:8080/api/products', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
          // Если появится JWT: 'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      alert('Объявление успешно создано!');
      navigate('/'); // Перенаправляем на главную к списку товаров
    } catch (error) {
      console.error(error);
      alert('Ошибка при создании товара: ' + (error.response?.data || error.message));
    } finally {
      setSubmitting(false);
    }
  };

  // Если пользователя еще нет (идет редирект), не рендерим форму
  if (!user) return null;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header user={user} onLogout={onLogout} />

      <main className="flex-grow max-w-2xl mx-auto w-full p-6">
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            Разместить объявление
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Название */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Название товара
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="Например, iPhone 13 Pro"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Описание */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Описание
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                placeholder="Опишите состояние товара, комплектацию и особенности..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 min-h-[120px]"
              />
            </div>

            {/* Цена */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Цена (₽)
              </label>
              <input
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                placeholder="0"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Справочники в ряд */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Категория */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Категория
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
                >
                  <option value="">Выберите</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* Статус */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Статус
                </label>
                <select
                  value={statusId}
                  onChange={(e) => setStatusId(e.target.value)}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
                >
                  <option value="">Выберите</option>
                  {statuses.map((st) => (
                    <option key={st.id} value={st.id}>{st.name || st.statusName}</option>
                  ))}
                </select>
              </div>

              {/* Доставка */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Доставка
                </label>
                <select
                  value={deliveryMethodId}
                  onChange={(e) => setDeliveryMethodId(e.target.value)}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
                >
                  <option value="">Выберите</option>
                  {deliveryMethods.map((dm) => (
                    <option key={dm.id} value={dm.id}>{dm.name || dm.methodName}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Загрузка фото */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Фотографии товара
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-red-500 transition-colors">
                <div className="space-y-1 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex text-sm text-gray-600">
                    <label className="relative cursor-pointer bg-white rounded-md font-semibold text-red-600 hover:text-red-700">
                      <span>Загрузить файлы</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, GIF до 10MB</p>
                </div>
              </div>
              {photos.length > 0 && (
                <div className="mt-2 text-sm text-gray-600 font-medium">
                  Выбрано файлов: {photos.length}
                </div>
              )}
            </div>

            {/* Кнопка отправки */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-red-600 text-white p-3 rounded-lg font-semibold hover:bg-red-700 transition disabled:bg-gray-400"
            >
              {submitting ? 'Публикация...' : 'Подать объявление'}
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default CreateProductPage;
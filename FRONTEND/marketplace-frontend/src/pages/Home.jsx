import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Импортируем Link для перехода
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';

function Home({ user, onLogout }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:8080/api/products');
        setProducts(res.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative"> {/* Добавили relative, чтобы позиционировать кнопку */}
      <Header user={user} onLogout={onLogout} />

      <main className="flex-grow p-6">
        <h2 className="text-2xl mb-4">Рекомендации</h2>

        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <div className="grid grid-cols-4 gap-4">
            {products.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </main>

      {/* КРУГЛАЯ КНОПКА «СОЗДАТЬ ОБЪЯВЛЕНИЕ» */}
      {user && (
        <Link
          to="/products/create"
          className="fixed bottom-8 right-8 bg-red-600 hover:bg-red-700 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group z-50"
          title="Создать объявление"
        >
          {/* Иконка плюса */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7 transition-transform duration-300 group-hover:rotate-90"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </Link>
      )}

      <Footer />
    </div>
  );
}

export default Home;
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

import Header from '../components/Header';
import Footer from '../components/Footer';

function ProfilePage({ user, onLogout }) {
  const { id } = useParams();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/api/users/${id}`
        );

        setProfile(response.data);

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header user={user} onLogout={onLogout} />

      <main className="flex-grow max-w-4xl mx-auto w-full p-6">
        {loading ? (
          <div className="text-center text-xl">
            Загрузка профиля...
          </div>
        ) : profile ? (
          <div className="bg-white rounded-2xl shadow p-8">
            
            {/* Аватар */}
            <div className="flex items-center gap-6 mb-8">
              <div className="w-24 h-24 rounded-full bg-blue-500 flex items-center justify-center text-white text-3xl font-bold">
                {profile.nickname?.[0]?.toUpperCase()}
              </div>

              <div>
                <h1 className="text-3xl font-bold">
                  {profile.nickname}
                </h1>

                <p className="text-gray-500">
                  ID: {profile.id}
                </p>
              </div>
            </div>

            {/* Информация */}
            <div className="space-y-4">
              
              <div>
                <h3 className="font-semibold text-gray-700">
                  Email
                </h3>

                <p className="text-gray-600">
                  {profile.email || 'Не указан'}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700">
                  Логин
                </h3>

                <p className="text-gray-600">
                  {profile.login || 'Не указан'}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700">
                  Телефон
                </h3>

                <p className="text-gray-600">
                  {profile.phone || 'Не указан'}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700">
                  Адрес
                </h3>

                <p className="text-gray-600">
                  {profile.address || 'Не указан'}
                </p>
              </div>

            </div>
          </div>
        ) : (
          <div className="text-center text-red-500 text-xl">
            Пользователь не найден
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default ProfilePage;
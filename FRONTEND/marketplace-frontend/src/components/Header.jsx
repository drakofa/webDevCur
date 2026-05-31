import { Link } from 'react-router-dom';

function Header({ user, onLogout }) {
  return (
    <header className="flex justify-between p-4 bg-white shadow">
      <Link to="/" className="text-red-600 font-bold text-xl">
        Market
      </Link>

      {/* ИСПРАВЛЕНО: Теперь комментарий оформлен правильно для JSX */}
      {user && user.role === 3 && (
        <Link to="/moderator" className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium transition">
          Панель модератора
        </Link>
      )}

      <div>
        {user ? (
          <div className="flex items-center gap-4">
            {/* ССЫЛКА НА ПРОФИЛЬ */}
            <Link 
              to={`/profile/${user.id}`} 
              className="text-red-600 hover:underline"
            >
              {user.nickname || 'Профиль'}
            </Link>

            <button onClick={onLogout}>
              Выйти
            </button>
          </div>
        ) : (
          <Link to="/auth">Войти</Link>
        )}
      </div>
    </header>
  );
}

export default Header;
import { Link } from 'react-router-dom';

function Header({ user, onLogout }) {
  return (
    <header className="flex justify-between p-4 bg-white shadow">
      <Link to="/" className="text-red-600 font-bold text-xl ">
        Market
      </Link>

      <div>
        {user ? (
          <div className="flex items-center gap-4">
            {/* ССЫЛКА НА ПРОФИЛЬ */}
            <Link 
              to={`/profile/${user.id}`} 
              className="text-red-600 hover:underline"
            >
              {user.nickname  || 'Профиль'}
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
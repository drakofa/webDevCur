import { useNavigate } from 'react-router-dom';
import Auth from '../components/Auth';

function AuthPage({ onLogin }) {
  const navigate = useNavigate();

  const handleSuccess = (userData) => {
    onLogin(userData);
    navigate('/');
  };

  return <Auth onLoginSuccess={handleSuccess} />;
}

export default AuthPage;
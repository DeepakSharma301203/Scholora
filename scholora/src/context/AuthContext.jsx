import { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [user, setUser] = useState(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      try {
        return jwtDecode(storedToken);
      } catch (e) {
        localStorage.removeItem('token');
        return null;
      }
    }
    return null;
  });
  
  const navigate = useNavigate();

  const loginAction = (data) => {
    if (data && data.success && data.token) {
      localStorage.setItem('token', data.token);
      setToken(data.token);
      const decodedUser = jwtDecode(data.token);
      setUser(decodedUser);

      const role = decodedUser.user.role;
      if (role === 'student') {
        navigate('/student/dashboard');
      } else if (role === 'teacher') {
        navigate('/teacher/dashboard');
      }
    } else {
      console.error('Login failed, no token received.');
    }
  };

  const logOut = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    navigate('/login');
  };

  const contextData = {
    token,
    user,
    loginAction,
    logOut,
  };

  return (
    <AuthContext.Provider value={contextData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import p5 from '../assets/p5.jpg'; // Your background image

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('student');
  const [notification, setNotification] = useState({ message: '', type: '' });
  const { loginAction } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();
  setNotification({ message: '', type: '' });

  const role = activeTab;
  const url =
    role === 'student'
      ? 'http://localhost:5000/api/students/login'
      : 'http://localhost:5000/api/teachers/login';

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (data.success) {
      loginAction({ ...data, role }); // store user + role in context
      setNotification({ message: 'Login successful!', type: 'success' });

      // Navigate to dashboard based on role
      if (role === "student") {
        navigate("/student/dashboard");
      } else {
        navigate("/teacher/dashboard");
      }
    } else {
      setNotification({
        message: data.message || 'Login failed. Please try again.',
        type: 'error',
      });
    }
  } catch (err) {
    setNotification({
      message: 'Login failed. Is the server running?',
      type: 'error',
    });
  }
};


  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-cover bg-center filter blur-sm"
        style={{ backgroundImage: `url(${p5})` }}
      ></div>
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl bg-white/80 shadow-xl backdrop-blur-lg">
        {/* --- Tabs + Home Button --- */}
        <div className="relative flex items-center justify-between rounded-t-2xl bg-gray-200 p-2">
          <div className="flex flex-1 relative">
            <div
              className={`absolute top-1 bottom-1 left-1 w-1/2 rounded-xl bg-blue-600 shadow-md transition-transform duration-300 ease-in-out ${
                activeTab === 'teacher' ? 'translate-x-full' : 'translate-x-0'
              }`}
            ></div>
            <button
              onClick={() => setActiveTab('student')}
              className={`relative z-10 flex-1 mx-1 py-2 text-center font-semibold transition-colors duration-300 ${
                activeTab === 'student' ? 'text-white' : 'text-gray-600'
              }`}
            >
              Student
            </button>
            <button
              onClick={() => setActiveTab('teacher')}
              className={`relative z-10 flex-1 mx-1 py-2 text-center font-semibold transition-colors duration-300 ${
                activeTab === 'teacher' ? 'text-white' : 'text-gray-600'
              }`}
            >
              Teacher
            </button>
          </div>

          {/* Home Button */}
          <Link
            to="/"
            className="ml-2 rounded-lg bg-blue-500 px-3 py-1 text-white text-sm font-semibold shadow hover:bg-blue-600"
          >
            Home
          </Link>
        </div>

        {/* --- Form Section --- */}
        <div className="p-8">
          <h2 className="text-center text-3xl font-bold text-gray-800">
            Welcome {activeTab === 'student' ? 'Student' : 'Teacher'}!
          </h2>
          <p className="text-center text-gray-600 mt-2">Sign in to continue</p>

          <form onSubmit={handleLogin} className="mt-8 space-y-6">
            {notification.message && (
              <div
                className={`rounded-md p-3 text-center font-medium ${
                  notification.type === 'success'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {notification.message}
              </div>
            )}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                placeholder={
                  activeTab === 'student'
                    ? 'your.id@student.school.edu'
                    : 'you@school.edu'
                }
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                placeholder="Enter your password"
              />
            </div>
            <div className="text-right">
              <a
                href="#"
                className="text-sm font-medium text-blue-600 hover:underline"
              >
                Forgot Password?
              </a>
            </div>
            <div>
              <button
                type="submit"
                className="w-full rounded-md bg-blue-600 px-6 py-3 text-lg font-semibold text-white shadow-md hover:bg-blue-700 transition-transform hover:scale-105"
              >
                Login
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Don't have an account?{' '}
            <Link
              to={activeTab === 'student' ? '/student-signup' : '/teacher-signup'}
              className="font-medium text-blue-600 hover:underline"
            >
              Sign Up Now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

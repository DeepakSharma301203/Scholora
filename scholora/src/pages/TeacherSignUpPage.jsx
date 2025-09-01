import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import p5 from '../assets/p5.jpg'; // Re-use the same background image

function TeacherSignupPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    subject: '',
  });
  // State for handling notifications (success or error messages)
  const [notification, setNotification] = useState({ message: '', type: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNotification({ message: '', type: '' }); // Reset notification on new submission

    // --- Frontend Validation ---
    if (formData.password !== formData.confirmPassword) {
      setNotification({ message: 'Passwords do not match.', type: 'error' });
      return;
    }
    if (formData.password.length < 6) {
      setNotification({ message: 'Password must be at least 6 characters long.', type: 'error' });
      return;
    }

    try {
      // --- API Call to the Backend ---
      const response = await fetch('http://localhost:5000/api/teachers/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // We don't send confirmPassword to the backend
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          subject: formData.subject,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // On success, show the message from the backend
        setNotification({ message: data.message, type: 'success' });
        
        // Redirect to the login page after a short delay
        setTimeout(() => {
          navigate('/login');
        }, 2500); // 2.5 seconds delay
      } else {
        // On failure, show the error message from the backend
        setNotification({ message: data.message, type: 'error' });
      }
    } catch (err) {
      // Handle network errors or if the server is down
      console.error('Signup request failed:', err);
      setNotification({ message: 'An unexpected error occurred. Please try again later.', type: 'error' });
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4 bg-gray-100">
      {/* Background Image & Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center filter blur-sm"
        style={{ backgroundImage: `url(${p5})` }}
      ></div>
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Signup Card */}
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white/80 shadow-xl backdrop-blur-lg">
        <div className="p-8">
          <h2 className="text-center text-3xl font-bold text-gray-800">Teacher Registration</h2>
          <p className="text-center text-gray-600 mt-2">Create your account to get started</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* --- Beautiful Notification Display --- */}
            {notification.message && (
              <div
                className={`rounded-md p-3 text-center text-sm font-medium ${
                  notification.type === 'success'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {notification.message}
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" name="fullName" id="fullName" required value={formData.fullName} onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  placeholder="e.g., Anjali Sharma" />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Primary Subject</label>
                <input type="text" name="subject" id="subject" required value={formData.subject} onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  placeholder="e.g., Physics" />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
              <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                placeholder="you@school.edu" />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                <input type="password" name="password" id="password" required value={formData.password} onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  placeholder="Min. 6 characters" />
              </div>
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirm Password</label>
                <input type="password" name="confirmPassword" id="confirmPassword" required value={formData.confirmPassword} onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  placeholder="Re-enter password" />
              </div>
            </div>

            <div>
              <button type="submit" className="w-full rounded-md bg-blue-600 px-6 py-3 text-lg font-semibold text-white shadow-md hover:bg-blue-700 transition-transform hover:scale-105">
                Create Account
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-blue-600 hover:underline">
              Login Here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default TeacherSignupPage;
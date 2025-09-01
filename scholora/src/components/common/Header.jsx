/*
File Location: /frontend/src/components/common/Header.jsx
Purpose: The main navigation bar, now correctly using AuthContext for dashboard navigation.
*/
import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext.jsx';
import logo from '../../assets/logo.png'; 

const Logo = () => (
  <Link to="/" className="text-2xl font-bold text-blue-900">
    <img src={logo} alt="Scholora Logo" className="h-10 w-auto" />
  </Link>
);


function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Get the user object from the context. It contains the decoded token info.
  const { token, user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();

  // Effect to apply or remove the 'dark' class on the HTML element
    // useEffect(() => {
    //     if (isDarkMode) {
    //         document.documentElement.classList.add('dark');
    //     } else {
    //         document.documentElement.classList.remove('dark');
    //     }
    // }, [isDarkMode]);

  // This function now uses the user role directly from the context.
  const handleDashboardClick = () => {
    // The JWT payload is nested under a 'user' property, so we check user.user.role
    if (token && user && user.user && user.user.role) {
        const rolePath = user.user.role.toLowerCase();
        console.log(`User role found in context: ${rolePath}. Redirecting...`);
        navigate(`/${rolePath}/dashboard`);
    } else {
        console.error('User role not found in context, logging out.');
        logOut();
    }
  };

  const navLinks = [
    { href: '/about', label: 'About Us' },
    { href: '/admissions', label: 'Admissions' },
    { href: '/academics', label: 'Academics' },
    { href: '/student-life', label: 'Student Life' },
    { href: '/contact', label: 'Contact' },
  ];

  // const toggleDarkMode = () => {
  //       setIsDarkMode(!isDarkMode);
  //   };

  return (
    <header className="fixed top-0 z-50 w-full bg-white shadow-md">
      {/* Main navigation bar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8">
        <div className="flex items-center">
          <Logo />
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex lg:gap-x-8">
          {navLinks.map((link) => (
            <Link key={link.label} to={link.href} className="font-semibold leading-6 text-gray-800 hover:text-blue-700">
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex lg:items-center lg:gap-x-4">
          {/* <button
              onClick={toggleDarkMode}
              className="rounded-md bg-gray-200 px-4 py-2 font-bold text-gray-800 shadow-sm transition-colors hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
          >
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button> */}
          {token ? (
            // If user is logged in, show Dashboard and Logout buttons
            <>
              <button
                onClick={handleDashboardClick}
                className="rounded-md bg-green-600 px-4 py-2 font-bold text-white shadow-sm transition-colors hover:bg-green-700"
              >
                DASHBOARD
              </button>
              <button
                onClick={logOut}
                className="rounded-md bg-red-600 px-4 py-2 font-bold text-white shadow-sm transition-colors hover:bg-red-700"
              >
                LOGOUT
              </button>
            </>
          ) : (
            // If user is logged out, show Login and Apply Now buttons
            <>
              {/* <button
                onClick={toggleDarkMode}
                className="rounded-md bg-gray-200 px-4 py-2 font-bold text-gray-800 shadow-sm transition-colors hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
              >
                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
              </button> */}
              <Link to="/login" className="rounded-md bg-blue-600 px-4 py-2 font-bold text-white shadow-sm transition-colors hover:bg-blue-700">
                LOGIN
              </Link>
              <Link to="/student-signup" className="rounded-md bg-orange-500 px-4 py-2 font-bold text-white shadow-sm transition-colors hover:bg-orange-600">
                APPLY NOW
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dialog */}
      {isMobileMenuOpen && (
        <div className="lg:hidden" role="dialog" aria-modal="true">
          <div className="fixed inset-0 z-50" />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      to={link.href}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                {/* Mobile Buttons */}
                <div className="py-6 space-y-4">
                  {token ? (
                    <>
                      <button
                        onClick={() => {
                          handleDashboardClick();
                          setIsMobileMenuOpen(false);
                        }}
                        className="-mx-3 block w-full rounded-lg bg-green-600 px-3 py-2.5 text-center text-base font-semibold leading-7 text-white hover:bg-green-700"
                      >
                        DASHBOARD
                      </button>
                      <button
                        onClick={() => {
                          logOut();
                          setIsMobileMenuOpen(false);
                        }}
                        className="-mx-3 block w-full rounded-lg bg-red-600 px-3 py-2.5 text-center text-base font-semibold leading-7 text-white hover:bg-red-700"
                      >
                        LOGOUT
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" className="-mx-3 block rounded-lg bg-blue-600 px-3 py-2.5 text-center text-base font-semibold leading-7 text-white hover:bg-blue-700" onClick={() => setIsMobileMenuOpen(false)}>
                        LOGIN
                      </Link>
                      <Link to="/student-signup" className="-mx-3 block rounded-lg bg-orange-500 px-3 py-2.5 text-center text-base font-semibold leading-7 text-white hover:bg-orange-600" onClick={() => setIsMobileMenuOpen(false)}>
                        APPLY NOW
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;


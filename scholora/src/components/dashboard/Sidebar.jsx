import { Link, useLocation } from 'react-router-dom';
import { FaTachometerAlt, FaBook, FaCalendarCheck, FaUser } from 'react-icons/fa';

const studentLinks = [
  { path: '/student/dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
  { path: '/student/courses', label: 'My Courses', icon: <FaBook /> },
  { path: '/student/attendance', label: 'Attendance', icon: <FaCalendarCheck /> },
  { path: '/student/profile', label: 'Profile', icon: <FaUser /> },
];

function Sidebar() {
  const location = useLocation();

  return (
    <aside className="hidden w-64 flex-shrink-0 flex-col bg-white shadow-md md:flex">
      <div className="flex h-16 items-center justify-center border-b text-xl font-bold text-blue-800">
        Scholora ERP
      </div>
      <nav className="flex-1 p-4">
        <ul>
          {studentLinks.map(link => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`flex items-center space-x-3 rounded-md px-3 py-2 font-semibold transition-colors ${
                  location.pathname === link.path
                    ? 'bg-blue-100 text-blue-800'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
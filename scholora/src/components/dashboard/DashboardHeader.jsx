import { useContext } from 'react';
import { FaSignOutAlt } from 'react-icons/fa';
import AuthContext from '../../context/AuthContext';

function DashboardHeader() {
  const { logOut } = useContext(AuthContext);

  return (
    <header className="flex h-16 items-center justify-end border-b bg-white px-6">
      <button
        onClick={logOut}
        className="flex items-center space-x-2 rounded-md bg-red-500 px-4 py-2 font-semibold text-white transition-colors hover:bg-red-600"
      >
        <FaSignOutAlt />
        <span>Logout</span>
      </button>
    </header>
  );
}

export default DashboardHeader;
import { useState, useEffect, useContext } from 'react';
import AuthContext from '../../context/AuthContext.jsx';

const FacultyCard = ({ teacher }) => (
  <div className="bg-gray-50 rounded-lg p-6 flex items-center space-x-6 shadow-sm hover:shadow-lg transition-shadow duration-300">
    <div className="flex-shrink-0 w-20 h-20 rounded-full bg-blue-200 flex items-center justify-center">
      <span className="text-3xl font-bold text-blue-700">{teacher.fullName.charAt(0)}</span>
    </div>
    <div>
      <h3 className="text-xl font-bold text-gray-800">{teacher.fullName}</h3>
      <p className="text-md text-blue-600 font-semibold">{teacher.subject}</p>
      {teacher.user?.email && <p className="text-sm text-gray-500 mt-1 break-all">{teacher.user.email}</p>}
    </div>
  </div>
);

function FacultyList() {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchFaculty = async () => {
      if (!token) {
        setError('Authentication token not found.');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('http://localhost:5000/api/teachers', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch faculty data.');
        }

        const data = await response.json();
        if (data.success) {
          setFaculty(data.teachers);
        } else {
          throw new Error(data.msg || 'Could not retrieve faculty.');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFaculty();
  }, [token]);

  return (
    <div className="mt-6 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Faculty</h2>
      
      {loading && <p className="text-center text-gray-500">Loading faculty members...</p>}
      {error && <p className="text-center text-red-500 bg-red-100 p-4 rounded-md">{error}</p>}
      
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {faculty.length > 0 ? (
            faculty.map((teacher) => (
              <FacultyCard key={teacher._id} teacher={teacher} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">No faculty members found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default FacultyList;


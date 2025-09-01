import { useState, useEffect, useContext } from 'react';
import { useLocation, Link } from 'react-router-dom';
import AuthContext from '../../context/AuthContext.jsx';
import Header from '../../components/common/Header.jsx';
import FacultyList from './Faculity.jsx'; 

function TeacherDashboard() {
    const [teacher, setTeacher] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // State for the "Manage Classes" view
    const [allClasses, setAllClasses] = useState([]);
    const [selectedClass, setSelectedClass] = useState(null);
    const [students, setStudents] = useState([]);
    const [classesLoading, setClassesLoading] = useState(false);
    const [studentsLoading, setStudentsLoading] = useState(false);
    const [viewError, setViewError] = useState('');

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { token } = useContext(AuthContext);
    const location = useLocation();
    
    const pathSegments = location.pathname.split('/'); // e.g., ["", "teacher", "classes", "Class 11"]
    const currentView = pathSegments[2] || 'dashboard'; // "classes", "profile", etc.
    const urlClassName = pathSegments[3] ? decodeURIComponent(pathSegments[3]) : null;

    // Set selectedClass based on URL on initial render and when URL changes
    useEffect(() => {
        setSelectedClass(urlClassName);
    }, [urlClassName]);

    // Fetch teacher's main profile
    useEffect(() => {
        const fetchProfile = async () => {
            if (!token) { setError('No token found.'); setLoading(false); return; }
            try {
                const res = await fetch('http://localhost:5000/api/teachers/me', { headers: { 'Authorization': `Bearer ${token}` } });
                const data = await res.json();
                if (data.success) setTeacher(data.data);
                else throw new Error(data.message || 'Could not fetch profile.');
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [token]);

    // Effect for fetching data for the current view
    useEffect(() => {
        const fetchViewData = async () => {
            if (currentView === 'classes' && token) {
                // If a class is selected in the URL, fetch its students
                if (selectedClass) {
                    setStudentsLoading(true);
                    setViewError('');
                    try {
                        const res = await fetch(`http://localhost:5000/api/teachers/classes/${encodeURIComponent(selectedClass)}`, { headers: { 'Authorization': `Bearer ${token}` } });
                        const data = await res.json();
                        if (data.success) setStudents(data.students);
                        else throw new Error(data.msg || 'Could not fetch students.');
                    } catch (err) {
                        setViewError(err.message);
                    } finally {
                        setStudentsLoading(false);
                    }
                } 
                // Otherwise, fetch the list of all classes
                else {
                    setClassesLoading(true);
                    setViewError('');
                    try {
                        const res = await fetch('http://localhost:5000/api/teachers/classes', { headers: { 'Authorization': `Bearer ${token}` } });
                        const data = await res.json();
                        if (data.success) setAllClasses(data.classes);
                        else throw new Error(data.msg || 'Could not fetch classes.');
                    } catch (err) {
                        setViewError(err.message);
                    } finally {
                        setClassesLoading(false);
                    }
                }
            }
        };
        fetchViewData();
    }, [currentView, selectedClass, token]);


    if (loading) return <div className="p-8 pt-24 text-center">Loading Dashboard...</div>;
    if (error) return <div className="p-8 pt-24 text-center text-red-500">{error}</div>;
    if (!teacher) return <div className="p-8 pt-24 text-center">Could not load teacher data.</div>;

    const renderView = () => {
        switch (currentView) {
            case 'profile':
                return (
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold">My Profile</h2>
                        <p className="mt-2"><strong>Full Name:</strong> {teacher.fullName}</p>
                        <p><strong>Primary Subject:</strong> {teacher.subject}</p>
                        <p><strong>Email:</strong> {teacher.user?.email}</p>
                    </div>
                );
            case 'idcard':
                return (
                     <div className="p-6 bg-white rounded-lg shadow-lg border border-gray-200 w-full max-w-xs mx-auto">
                        <h2 className="text-xl font-bold text-center mb-4">📚 Teacher ID Card</h2>
                        <div className="text-center">
                            <div className="w-24 h-24 mx-auto rounded-full bg-gray-200 flex items-center justify-center text-4xl font-bold text-gray-600">
                                {teacher.fullName.charAt(0)}
                            </div>
                            <p className="mt-4 font-semibold text-lg">{teacher.fullName}</p>
                            <p className="text-gray-600 font-medium">{teacher.subject}</p>
                            <p className="text-gray-600">{teacher.user?.email}</p>
                            <p className="mt-2 text-sm text-gray-400">ID: {teacher._id}</p>
                        </div>
                    </div>
                );
            case 'classes':
                 return (
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        {/* If a class is selected, show student list and a back button */}
                        {selectedClass ? (
                            <div>
                                <Link to="/teacher/classes" className="inline-block mb-6 text-blue-600 hover:underline">
                                    &larr; Back to All Classes
                                </Link>
                                <h2 className="text-2xl font-semibold">Students in {selectedClass}</h2>
                                {studentsLoading && <p className="mt-4">Loading students...</p>}
                                {viewError && <p className="mt-4 text-red-500">{viewError}</p>}
                                {!studentsLoading && !viewError && (
                                    <div className="mt-4 overflow-x-auto">
                                        <table className="min-w-full bg-white border">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="py-2 px-4 border-b">Student Name</th>
                                                    <th className="py-2 px-4 border-b">Phone Number</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {students.length > 0 ? (
                                                    students.map(student => (
                                                        <tr key={student._id} className="hover:bg-gray-50">
                                                            <td className="py-2 px-4 border-b">{student.studentName}</td>
                                                            <td className="py-2 px-4 border-b">{student.phone}</td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="2" className="text-center py-4">No students found in this class.</td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        ) : (
                            // Otherwise, show the list of all classes
                            <div>
                                <h2 className="text-2xl font-semibold">Manage Classes</h2>
                                <p className="mt-2 text-gray-600">Select a class to view the list of students.</p>
                                {classesLoading && <p className="mt-4">Loading classes...</p>}
                                {viewError && <p className="mt-4 text-red-500">{viewError}</p>}
                                {!classesLoading && !viewError && (
                                    <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                        {allClasses.length > 0 ? (
                                            allClasses.map(className => (
                                                <Link to={`/teacher/classes/${encodeURIComponent(className)}`} key={className} className="block p-6 bg-blue-50 text-center rounded-lg shadow-sm hover:bg-blue-100 hover:shadow-md transition">
                                                    <p className="font-semibold text-blue-800">{className}</p>
                                                </Link>
                                            ))
                                        ) : (
                                            <p className="col-span-full text-center text-gray-500">No classes with students found.</p>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                );
            case 'faculty':
                return <FacultyList />;
            default:
                return (
                     <div className="p-4 sm:p-8">
                        <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
                        <p className="mt-4 text-xl">Welcome, {teacher.fullName}!</p>
                        <p className="mt-4">This is your main dashboard. Use the sidebar to navigate.</p>
                         <div className="mt-6 p-6 bg-white rounded-lg shadow-md">
                            <p className="font-semibold text-lg">Your Primary Subject:</p>
                            <p className="text-blue-600 text-xl font-bold mt-1">{teacher.subject}</p>
                        </div>
                    </div>
                );
        }
    };

    return (
         <div className="bg-gray-100 min-h-screen">
            <Header />
            {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"></div>}
            <div className="flex pt-16">
                 <div className={`fixed inset-y-0 left-0 w-64 h-screen bg-gray-800 text-white flex-col z-30 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="p-4 text-xl font-bold text-center border-b border-gray-700">Teacher Menu</div>
                    <nav className="mt-4 flex-1">
                        <Link onClick={() => setIsSidebarOpen(false)} to="/teacher/dashboard" className={`flex items-center p-4 hover:bg-gray-700 ${currentView === 'dashboard' ? 'bg-gray-700' : ''}`}>Dashboard</Link>
                        <Link onClick={() => setIsSidebarOpen(false)} to="/teacher/profile" className={`flex items-center p-4 hover:bg-gray-700 ${currentView === 'profile' ? 'bg-gray-700' : ''}`}>My Profile</Link>
                        <Link onClick={() => { setIsSidebarOpen(false); setSelectedClass(null); }} to="/teacher/classes" className={`flex items-center p-4 hover:bg-gray-700 ${currentView === 'classes' ? 'bg-gray-700' : ''}`}>Manage Classes</Link>
                        <Link onClick={() => setIsSidebarOpen(false)} to="/teacher/faculty" className={`flex items-center p-4 hover:bg-gray-700 ${currentView === 'faculty' ? 'bg-gray-700' : ''}`}>Faculty</Link>
                        <Link onClick={() => setIsSidebarOpen(false)} to="/teacher/idcard" className={`flex items-center p-4 hover:bg-gray-700 ${currentView === 'idcard' ? 'bg-gray-700' : ''}`}>ID Card</Link>
                    </nav>
                </div>
                <main className="flex-1 lg:ml-64 bg-gray-100">
                    <div className="p-4 sm:p-8">
                        <button className="p-2 mb-4 text-gray-600 rounded-md hover:bg-gray-200 lg:hidden" onClick={() => setIsSidebarOpen(true)}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                        {renderView()}
                    </div>
                </main>
            </div>
        </div>
    );
}

export default TeacherDashboard;


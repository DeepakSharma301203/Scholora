import { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import { academicData } from '../academics/_data';
import Header from '../../components/common/Header';
import FacultyList from '../teachers/Faculity';

function StudentDashboard() {
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    // State for classmates
    const [classmates, setClassmates] = useState([]);
    const [classmatesError, setClassmatesError] = useState('');
    const [classmatesLoading, setClassmatesLoading] = useState(false);

    // New state for managing sidebar visibility on mobile
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const { token } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const path = location.pathname.split('/').pop();
    const currentView = ['student', 'dashboard', ''].includes(path) ? 'dashboard' : path;

    // Effect for fetching main student profile
    useEffect(() => {
        const fetchProfile = async () => {
            if (!token) {
                setError('No token found. Please login again.');
                setLoading(false);
                return;
            }
            try {
                const response = await fetch('http://localhost:5000/api/students/me', {
                    headers: { 'Authorization': `Bearer ${token}` },
                });
                const data = await response.json();
                if (data.success) {
                    setStudent(data.student);
                } else {
                    throw new Error(data.msg || 'Could not fetch profile.');
                }
            } catch (err) {
                setError(err.message || 'Failed to fetch profile.');
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [token]);

    // Effect for fetching classmates when the view changes to 'classmates'
    useEffect(() => {
        const fetchClassmates = async () => {
            if (currentView === 'classmates' && token) {
                setClassmatesLoading(true);
                setClassmatesError('');
                try {
                    const response = await fetch('http://localhost:5000/api/students/classmates', {
                        headers: { 'Authorization': `Bearer ${token}` },
                    });
                    const data = await response.json();
                    if (data.success) {
                        setClassmates(data.classmates);
                    } else {
                        throw new Error(data.msg || 'Could not fetch classmates.');
                    }
                } catch (err) {
                    setClassmatesError(err.message);
                } finally {
                    setClassmatesLoading(false);
                }
            }
        };
        fetchClassmates();
    }, [currentView, token]);

    if (loading) return <div className="p-8 text-center">Loading Dashboard...</div>;
    if (error) return <div className="p-8 text-center text-red-500">{error}</div>;
    if (!student) return <div className="p-8 text-center">Could not load student data.</div>;

    const renderView = () => {
        switch (currentView) {
            case 'profile':
                return (
                    <div className="mt-6 p-6 bg-white rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold">My Profile</h2>
                        <p className="mt-2"><strong>Full Name:</strong> {student.studentName}</p>
                        <p><strong>Class:</strong> {student.applyingForClass}</p>
                        <p><strong>Parent Name:</strong> {student.parentName}</p>
                        <p><strong>Phone:</strong> {student.phone}</p>
                    </div>
                );
            case 'idcard':
                return (
                    <div className="mt-6 p-6 bg-white rounded-lg shadow-lg border border-gray-200 w-full max-w-xs mx-auto">
                        <h2 className="text-xl font-bold text-center mb-4">🎓 Student ID Card</h2>
                        <div className="text-center">
                            <div className="w-24 h-24 mx-auto rounded-full bg-gray-200 flex items-center justify-center text-4xl font-bold text-gray-600">
                                {student.studentName.charAt(0)}
                            </div>
                            <p className="mt-4 font-semibold text-lg">{student.studentName}</p>
                            <p className="text-gray-600">{student.applyingForClass}</p>
                            <p className="text-gray-600">{student.phone}</p>
                            <p className="text-gray-600">{student.user?.email}</p>
                            <p className="mt-2 text-sm text-gray-400">ID: {student._id}</p>
                        </div>
                    </div>
                );
            case 'syllabus':
                const gradeKeySyllabus = student.applyingForClass ? `class-${student.applyingForClass.split(' ')[1]}`.toLowerCase() : null;
                const classInfoSyllabus = gradeKeySyllabus && academicData[gradeKeySyllabus] ? academicData[gradeKeySyllabus] : { subjects: [], timetable: [] };
                return (
                    <div className="mt-6 p-6 bg-white rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold">Syllabus for {student.applyingForClass}</h2>
                        <ul className="mt-4 list-disc list-inside space-y-2">
                            {classInfoSyllabus.subjects.length > 0 ? (
                                classInfoSyllabus.subjects.map((subject, index) => (
                                    <li key={index} className="text-gray-700">{subject}</li>
                                ))
                            ) : (
                                <li className="text-gray-500">No syllabus information available for this class.</li>
                            )}
                        </ul>
                    </div>
                );
            case 'timetable':
                const gradeKeyTimetable = student.applyingForClass ? `class-${student.applyingForClass.split(' ')[1]}`.toLowerCase() : null;
                const classInfoTimetable = gradeKeyTimetable && academicData[gradeKeyTimetable] ? academicData[gradeKeyTimetable] : { timetable: [] };
                
                const groupedTimetable = classInfoTimetable.timetable.reduce((acc, current) => {
                    const day = current.day;
                    if (!acc[day]) acc[day] = [];
                    acc[day].push(current);
                    return acc;
                }, {});

                const daysOfWeek = [...new Set(classInfoTimetable.timetable.map(item => item.day))];
                const timeSlots = [...new Set(classInfoTimetable.timetable.map(item => item.time))];

                return (
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold">Timetable for {student.applyingForClass}</h2>
                        {daysOfWeek.length > 0 ? (
                            <>
                                {/* Desktop View: Table (hidden on small screens) */}
                                <div className="mt-4 overflow-x-auto hidden md:block">
                                    <table className="min-w-full bg-white border">
                                        <thead>
                                            <tr className="bg-gray-100 uppercase text-sm">
                                                <th className="py-3 px-6 text-left">Day</th>
                                                {timeSlots.map(time => <th key={time} className="py-3 px-6 text-left">{time}</th>)}
                                            </tr>
                                        </thead>
                                        <tbody className="text-gray-600 text-sm">
                                            {daysOfWeek.map(day => (
                                                <tr key={day} className="border-b hover:bg-gray-50">
                                                    <td className="py-3 px-6 text-left font-medium">{day}</td>
                                                    {timeSlots.map(time => {
                                                        const subject = groupedTimetable[day]?.find(s => s.time === time)?.subject || '-';
                                                        return <td key={time} className="py-3 px-6 text-left">{subject}</td>;
                                                    })}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Mobile View: List (visible only on small screens) */}
                                <div className="mt-4 space-y-6 md:hidden">
                                    {daysOfWeek.map(day => (
                                        <div key={day}>
                                            <h3 className="font-bold text-lg text-gray-800 border-b pb-2 mb-3">{day}</h3>
                                            <ul className="space-y-3">
                                                {groupedTimetable[day]?.map(slot => (
                                                    <li key={slot.time} className="flex justify-between items-center text-sm">
                                                        <span className="text-gray-500">{slot.time}</span>
                                                        <span className="font-semibold text-gray-700 text-right">{slot.subject}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <p className="mt-4 text-gray-500">No timetable information available for this class.</p>
                        )}
                    </div>
                );
            case 'classmates':
                return (
                    <div className="mt-6 p-6 bg-white rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold">Classmates in {student.applyingForClass}</h2>
                        {classmatesLoading && <p className="mt-4 text-gray-500">Loading classmates...</p>}
                        {classmatesError && <p className="mt-4 text-red-500">{classmatesError}</p>}
                        
                        { !classmatesLoading && !classmatesError && (
                            <ul className="mt-4 divide-y divide-gray-200">
                                {classmates.length > 0 ? (
                                    classmates.map((classmate) => (
                                        <li key={classmate._id} className="py-4 flex items-center">
                                            <span className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                                                {classmate.studentName.charAt(0)}
                                            </span>
                                            <div className="ml-4">
                                                <p className="font-medium text-gray-900">{classmate.studentName}</p>
                                                <p className="text-sm text-gray-500">Phone: {classmate.phone}</p>
                                            </div>
                                        </li>
                                    ))
                                ) : (
                                    <p className="text-gray-500">No other students found in your class.</p>
                                )}
                            </ul>
                        )}
                    </div>
                );
            case 'faculty':
                return <FacultyList />;
            
            default:
                return (
                    <div className="p-4 sm:p-8">
                        <h1 className="text-3xl font-bold">Student Dashboard</h1>
                        <p className="mt-4 text-xl">Welcome, {student.studentName} !</p>
                        <p className="mt-4">This is your main dashboard. Use the navigation to explore different sections.</p>
                        <div className="mt-6 p-6 bg-white rounded-lg shadow-md">
                            <p className="font-semibold text-lg">Your Current Class:</p>
                            <p className="text-blue-600 text-xl font-bold mt-1">{student.applyingForClass}</p>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="bg-gray-100 min-h-screen">
            <Header />

            {/* Overlay for mobile */}
            {isSidebarOpen && (
                <div 
                    onClick={() => setIsSidebarOpen(false)}
                    className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
                ></div>
            )}

            <div className="flex pt-16">
                {/* Sidebar */}
                <div className={`fixed inset-y-0 left-0 w-64 h-screen bg-gray-800 text-white flex-col z-30 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="p-4 text-xl font-bold text-center border-b border-gray-700">
                        Student Menu
                    </div>
                    <nav className="mt-4 flex-1">
                        <Link onClick={() => setIsSidebarOpen(false)} to="/student/dashboard" className={`flex items-center p-4 hover:bg-gray-700 transition-colors ${currentView === 'dashboard' ? 'bg-gray-700' : ''}`}>Dashboard</Link>
                        <Link onClick={() => setIsSidebarOpen(false)} to="/student/profile" className={`flex items-center p-4 hover:bg-gray-700 transition-colors ${currentView === 'profile' ? 'bg-gray-700' : ''}`}>My Profile</Link>
                        <Link onClick={() => setIsSidebarOpen(false)} to="/student/syllabus" className={`flex items-center p-4 hover:bg-gray-700 transition-colors ${currentView === 'syllabus' ? 'bg-gray-700' : ''}`}>Syllabus</Link>
                        <Link onClick={() => setIsSidebarOpen(false)} to="/student/timetable" className={`flex items-center p-4 hover:bg-gray-700 transition-colors ${currentView === 'timetable' ? 'bg-gray-700' : ''}`}>Timetable</Link>
                        <Link onClick={() => setIsSidebarOpen(false)} to="/student/classmates" className={`flex items-center p-4 hover:bg-gray-700 transition-colors ${currentView === 'classmates' ? 'bg-gray-700' : ''}`}>My Classmates</Link>
                        <Link onClick={() => setIsSidebarOpen(false)} to="/student/idcard" className={`flex items-center p-4 hover:bg-gray-700 transition-colors ${currentView === 'idcard' ? 'bg-gray-700' : ''}`}>ID Card</Link>
                        <Link onClick={() => setIsSidebarOpen(false)} to="/student/faculty" className={`flex items-center p-4 hover:bg-gray-700 transition-colors ${currentView === 'faculty' ? 'bg-gray-700' : ''}`}>Faculty</Link>
                    </nav>
                </div>

                {/* Main Content */}
                <main className="flex-1 lg:ml-64 bg-gray-100">
                    <div className="p-4 sm:p-8">
                        {/* Hamburger Button for Mobile/Tablet */}
                        <button
                            className="p-2 mb-4 text-gray-600 rounded-md hover:bg-gray-200 lg:hidden"
                            onClick={() => setIsSidebarOpen(true)}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        {renderView()}
                    </div>
                </main>
            </div>
        </div>
    );
}

export default StudentDashboard;


import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import ScrollToTop from './components/common/ScrollToTop.jsx';
import ProtectedRoute from './components/common/ProtectedRoute.jsx';

// Layouts and Pages
import PublicLayout from './layouts/PublicLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import About from './pages/AboutPage.jsx';
import Contact from './pages/ContactPage.jsx';
import Admissions from './pages/AdmissionsPage.jsx';
import StudentLife from './pages/StudentLifePage.jsx';
import Career from './pages/CareersPage.jsx';
import Library from './pages/LibraryPage.jsx';
import AcademicsPage from './pages/academics/AcademicsPage.jsx';
import ClassDetailPage from './pages/academics/ClassDetailPage.jsx';
import StudentSignupPage from './pages/AdmissionFormPage.jsx';
import TeacherSignupPage from './pages/TeacherSignUpPage.jsx';
import StudentDashboard from './pages/student/StudentDashboard.jsx';
import TeacherDashboard from './pages/teachers/TeacherDashboard.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToTop />
        <Routes>
          {/* Public routes wrapped in the PublicLayout */}
          <Route element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/student-life" element={<StudentLife />} />
            <Route path="/careers" element={<Career />} />
            <Route path="/library" element={<Library />} />
            <Route path="/academics" element={<AcademicsPage />} />
            <Route path="/academics/:classId" element={<ClassDetailPage />} />
          </Route>

          {/* Auth routes without a layout */}
          <Route path='/student-signup' element={<StudentSignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/teacher-signup" element={<TeacherSignupPage />} />
          <Route path="/student-signup" element={<StudentSignupPage />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            {/* FIX: Use a wildcard to match all sub-routes of the student dashboard */}
            <Route path="/student/*" element={<StudentDashboard />} />
            
            {/* FIX: Use a wildcard for the teacher dashboard as well */}
            <Route path="/teacher/*" element={<TeacherDashboard />} />
          </Route>

          {/* Catch-all 404 Page */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;


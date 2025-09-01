import { useState } from 'react';
import { Link } from 'react-router-dom';
import p5 from '../assets/p5.jpg'; // Your background image

function AdmissionFormPage() {
    const [formData, setFormData] = useState({
        studentName: '',
        parentName: '',
        email: '',
        phone: '',
        applyingForClass: '',
        password: '',
    });
    
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const { studentName, parentName, email, phone, applyingForClass, password } = formData;

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            const res = await fetch('http://localhost:5000/api/students/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            
            if (!res.ok) {
                // Use the error message from the backend, or a default one
                throw new Error(data.message || 'Something went wrong. Please try again.');
            }

            setIsSubmitted(true);

        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    if (isSubmitted) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-blue-50 p-4">
                <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-xl">
                    <h2 className="text-3xl font-bold text-green-600">Registration Successful!</h2>
                    <p className="mt-4 text-lg text-gray-700">
                        Your account has been created. You can now log in with your credentials.
                    </p>
                    <Link to="/login" className="mt-8 inline-block rounded-md bg-blue-600 px-6 py-3 font-semibold text-white">
                        Go to Login
                    </Link>
                </div>
            </div>
        );
    }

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
                    <h2 className="text-center text-3xl font-bold text-gray-800">Admission & Registration</h2>
                    <p className="text-center text-gray-600 mt-2">Fill out the form to start your admission process</p>
                    
                    <form onSubmit={onSubmit} className="mt-8 space-y-5">
                        {/* --- Notification Area --- */}
                        {error && (
                            <div className="rounded-md bg-red-100 p-3 text-center text-sm font-medium text-red-700">
                                {error}
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            <div>
                                <label htmlFor="studentName" className="block text-sm font-medium text-gray-700">Student's Full Name</label>
                                <input type="text" id="studentName" value={studentName} onChange={onChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label htmlFor="parentName" className="block text-sm font-medium text-gray-700">Parent's Full Name</label>
                                <input type="text" id="parentName" value={parentName} onChange={onChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
                            </div>
                        </div>
                        
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input type="email" id="email" value={email} onChange={onChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Create a Password</label>
                            <input type="password" id="password" value={password} onChange={onChange} required placeholder="Min. 6 characters" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
                        </div>
                        
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                             <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Mobile Number</label>
                                <input type="tel" id="phone" value={phone} onChange={onChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label htmlFor="applyingForClass" className="block text-sm font-medium text-gray-700">Applying for Class</label>
                                <select id="applyingForClass" value={applyingForClass} onChange={onChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                                    <option value="">Select a Class</option>
                                    {Array.from({ length: 12 }, (_, i) => (
                                        <option key={i + 1} value={`Class ${i + 1}`}>
                                            Class {i + 1}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <button type="submit" disabled={isLoading} className="w-full rounded-md bg-blue-600 px-6 py-3 text-lg font-semibold text-white shadow-md transition-transform hover:scale-105 hover:bg-blue-700 disabled:bg-gray-400 disabled:hover:scale-100">
                                {isLoading ? 'Submitting...' : 'Register & Submit'}
                            </button>
                        </div>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-500">
                        Already have an account? <Link to="/login" className="font-medium text-blue-600 hover:underline">Login here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AdmissionFormPage;


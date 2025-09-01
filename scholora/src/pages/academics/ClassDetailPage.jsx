import { useParams } from 'react-router-dom';
import { academicData } from './_data';
import NotFoundPage from '../NotFoundPage'; // To show if the class ID is invalid

// Simple Checkmark Icon Component for the syllabus list
function CheckIcon() {
  return (
    <svg
      className="h-6 w-6 flex-shrink-0 text-blue-600"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}

function ClassDetailPage() {
  // useParams() gets the dynamic part of the URL, in this case, the 'classId'
  const { classId } = useParams();
  const classDetails = academicData[classId];

  // If no data is found for the given classId, show the 404 page
  if (!classDetails) {
    return <NotFoundPage />;
  }

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  return (
    <div className="bg-gray-50">
      {/* Hero Section for the Class */}
      <div className="bg-blue-100">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-blue-900 sm:text-6xl">{classDetails.name}</h1>
          <p className="mt-6 text-lg leading-8 text-gray-700">{classDetails.description}</p>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="space-y-16">
          
          {/* Section 1: Syllabus */}
          <div className="rounded-xl bg-white p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800">Syllabus</h2>
            <p className="mt-2 text-gray-600">
              The curriculum for {classDetails.name} covers the following core subjects to provide a comprehensive learning experience.
            </p>
            <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {classDetails.subjects.map((subject) => (
                <li key={subject} className="flex items-center space-x-3">
                  <CheckIcon />
                  <span className="text-lg text-gray-800">{subject}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 2: Fee Structure */}
          <div className="rounded-xl bg-white p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800">Fee Structure</h2>
            <p className="mt-2 text-gray-600">
              A transparent breakdown of the fees for the academic year.
            </p>
            <div className="mt-8 flow-root">
              <div className="divide-y divide-gray-200">
                <div className="flex items-center justify-between py-4">
                  <p className="text-lg text-gray-600">Tuition Fee</p>
                  <p className="text-lg font-semibold text-blue-700">{classDetails.fees.tuition}</p>
                </div>
                <div className="flex items-center justify-between py-4">
                  <p className="text-lg text-gray-600">Admission Fee</p>
                  <p className="text-lg font-semibold text-blue-700">{classDetails.fees.admission}</p>
                </div>
                <div className="flex items-center justify-between py-4">
                  <p className="text-lg text-gray-600">Other Charges</p>
                  <p className="text-lg font-semibold text-blue-700">{classDetails.fees.otherCharges}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Weekly Timetable */}
          <div className="rounded-xl bg-white p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800">Weekly Timetable</h2>
            <p className="mt-2 text-gray-600">
              A typical weekly schedule. Please note that this is a sample and may be subject to minor changes.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {daysOfWeek.map(day => (
                <div key={day}>
                  <h3 className="text-lg font-semibold text-center mb-4 text-gray-800">{day}</h3>
                  <div className="space-y-3">
                    {classDetails.timetable
                      .filter(slot => slot.day === day)
                      .map((slot, index) => (
                        <div key={index} className="rounded-lg bg-blue-50 p-3 text-center">
                          <p className="text-sm font-bold text-blue-800">{slot.subject}</p>
                          <p className="text-xs text-gray-600">{slot.time}</p>
                        </div>
                      ))}
                    {/* Show a message if no classes are scheduled for a day */}
                    {classDetails.timetable.filter(slot => slot.day === day).length === 0 && (
                      <div className="rounded-lg bg-gray-50 p-3 text-center">
                        <p className="text-xs text-gray-400">No classes</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

export default ClassDetailPage;
/*
File Location: /frontend/src/pages/CareersPage.jsx
Purpose: To display job openings and information about working at the school.
*/
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaBriefcase, FaClock } from 'react-icons/fa';
import p6 from '../assets/p6.jpg';

// Sub-component for the page header/banner

const AboutHero = () => (
  <section className="relative h-[60vh] min-h-[400px] w-full bg-cover bg-center text-white">
    {/* Background Image */}
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${p6})` }}
    ></div>
    {/* Overlay for better text readability */}
    <div className="absolute inset-0 bg-black/40"></div>
    {/* Content */}
    <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
        Careers
      </h1>
      <p className="mt-2 max-w-2xl text-lg text-gray-200">
        Scholora empowers its students to Discover Themselves
      </p>
    </div>
  </section>
);

// Sub-component for a single job listing card
const JobCard = ({ title, department, location, type }) => (
  <div className="rounded-lg border bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
    <h3 className="text-xl font-bold text-blue-800">{title}</h3>
    <div className="mt-4 flex flex-col space-y-2 text-gray-600 sm:flex-row sm:space-y-0 sm:space-x-4">
      <span className="flex items-center">
        <FaBriefcase className="mr-2 text-blue-500" /> {department}
      </span>
      <span className="flex items-center">
        <FaMapMarkerAlt className="mr-2 text-blue-500" /> {location}
      </span>
      <span className="flex items-center">
        <FaClock className="mr-2 text-blue-500" /> {type}
      </span>
    </div>
    <div className="mt-6 text-right">
      <Link to="#" className="font-semibold text-blue-600 hover:underline">
        View Details & Apply
      </Link>
    </div>
  </div>
);


function CareersPage() {
  // Placeholder data for job openings. This would come from your backend.
  const jobOpenings = [
    {
      title: 'Senior Mathematics Teacher (Grades 9-12)',
      department: 'Academics',
      location: 'Hyderabad Campus',
      type: 'Full-time',
    },
    {
      title: 'Admissions Counselor',
      department: 'Administration',
      location: 'Bangalore Campus',
      type: 'Full-time',
    },
    {
      title: 'IT Systems Administrator',
      department: 'IT & Support',
      location: 'Mumbai Campus',
      type: 'Full-time',
    },
    {
      title: 'Part-time Music Teacher (Vocal)',
      department: 'Co-curricular',
      location: 'Delhi Campus',
      type: 'Part-time',
    },
  ];

  return (
    <div>
        <AboutHero />

      {/* Work Culture Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Join Our Team of Innovators
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              At Scholora, we believe that our strength lies in our people. We are a community of passionate educators, dedicated administrators, and creative individuals committed to shaping the future. We offer a collaborative work environment, opportunities for professional growth, and the chance to make a real impact on students' lives.
            </p>
          </div>
        </div>
      </section>

      {/* Job Openings Section */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Current Openings
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Explore the opportunities to become a part of our dynamic team.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-4xl space-y-8">
            {jobOpenings.length > 0 ? (
              jobOpenings.map((job) => (
                <JobCard
                  key={job.title}
                  title={job.title}
                  department={job.department}
                  location={job.location}
                  type={job.type}
                />
              ))
            ) : (
              <p className="text-center text-gray-500">
                There are currently no open positions. Please check back later.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default CareersPage;
    
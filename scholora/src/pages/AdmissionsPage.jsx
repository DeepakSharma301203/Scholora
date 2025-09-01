/*
File Location: /frontend/src/pages/AdmissionsPage.jsx
Purpose: Outlines the school's admission process and provides a call to action.
*/
import { Link } from 'react-router-dom';
import { FaRegPaperPlane, FaUserFriends, FaClipboardCheck, FaAward } from 'react-icons/fa';
import p5 from '../assets/p5.jpg';


const AboutHero = () => (
  <section className="relative h-[60vh] min-h-[400px] w-full bg-cover bg-center text-white">
    {/* Background Image */}
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${p5})` }}
    ></div>
    {/* Overlay for better text readability */}
    <div className="absolute inset-0 bg-black/40"></div>
    {/* Content */}
    <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
        Admission Details
      </h1>
      <p className="mt-2 max-w-2xl text-lg text-gray-200">
        Scholora empowers its students to Discover Themselves
      </p>
    </div>
  </section>
);

// UPDATED: Sub-component for a single step, now styled as an interactive card
const ProcessStep = ({ icon, step, title, description }) => (
  <div className="group relative transform rounded-lg border bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
    <div className="absolute -top-5 left-8 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg">
      {icon}
    </div>
    <h3 className="mt-6 text-xl font-bold text-gray-900">{step}: {title}</h3>
    <p className="mt-4 text-gray-600">{description}</p>
  </div>
);

function AdmissionsPage() {
  // UPDATED: More detailed descriptions for each step
  const admissionSteps = [
    {
      step: 'Step 1',
      title: 'Submit Online Enquiry',
      description: 'Begin your journey by filling out our online enquiry form with your basic details. This initial step helps us understand your needs. Our admissions counselors will receive your information and contact you within 24 hours to guide you further.',
      icon: <FaRegPaperPlane size={20} />,
    },
    {
      step: 'Step 2',
      title: 'Campus Visit & Counseling',
      description: 'We invite you for a personalized counseling session and a comprehensive tour of our state-of-the-art campus. This is a great opportunity to experience our facilities, meet faculty, and ask any questions you may have about our curriculum and culture.',
      icon: <FaUserFriends size={20} />,
    },
    {
      step: 'Step 3',
      title: 'Application & Document Submission',
      description: 'After the counseling session, you can complete the official application form. You will need to submit necessary documents, such as the student\'s birth certificate, previous academic records, transfer certificate, and photographs.',
      icon: <FaClipboardCheck size={20} />,
    },
    {
      step: 'Step 4',
      title: 'Confirmation of Admission',
      description: 'Upon successful review of the application and a friendly interaction with the prospective student, we will extend a formal offer of admission. To confirm your child\'s place at Scholora, complete the fee payment within the specified time.',
      icon: <FaAward size={20} />,
    },
  ];

  return (
    <div>
      <AboutHero />

      {/* Admission Process Section */}
      <section className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Our Admission Procedure
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              We have a simple and transparent four-step process to ensure a smooth and hassle-free experience for prospective students and parents.
            </p>
          </div>
          {/* UPDATED: Changed to a responsive grid layout for the cards */}
          <div className="mx-auto mt-20 grid max-w-lg grid-cols-1 gap-12 lg:max-w-none lg:grid-cols-2">
            {admissionSteps.map((step) => (
              <ProcessStep
                key={step.step}
                step={step.step}
                title={step.title}
                description={step.description}
                icon={step.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Apply Now CTA Section */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Ready to Join the Scholora Family?
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Take the first step towards securing a bright future for your child.
          </p>
          <Link
            to="/student-signup"
            className="mt-8 inline-block rounded-md bg-blue-500 px-10 py-4 font-bold text-white shadow-lg transition-transform hover:scale-105"
          >
            APPLY NOW
          </Link>
        </div>
      </section>
    </div>
  );
}

export default AdmissionsPage;

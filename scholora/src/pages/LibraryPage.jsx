import p8 from "../assets/p8.jpg"; 
import p9 from "../assets/p9.jpg";
import { FaBook, FaLaptop, FaUsers, FaClock } from 'react-icons/fa';

// Sub-component for the page header/banner
const AboutHero = () => (
  <section className="relative h-[60vh] min-h-[400px] w-full bg-cover bg-center text-white">
    {/* Background Image */}
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${p8})` }}
    ></div>
    {/* Overlay */}
    <div className="absolute inset-0 bg-black/40"></div>
    {/* Content */}
    <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
        Library
      </h1>
      <p className="mt-2 max-w-2xl text-lg text-gray-200">
        Scholora empowers its students to Discover Themselves
      </p>
    </div>
  </section>
);

// Sub-component for feature cards
const FeatureCard = ({ icon, title, description }) => (
  <div className="rounded-lg bg-white p-6 text-center shadow-lg transition-transform hover:-translate-y-2">
    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
      {icon}
    </div>
    <h3 className="mt-4 text-xl font-bold text-gray-900">{title}</h3>
    <p className="mt-2 text-gray-600">{description}</p>
  </div>
);

function LibraryPage() {
  const libraryFeatures = [
    {
      title: 'Vast Collection',
      description: 'Over 20,000 books, including fiction, non-fiction, reference materials, and academic journals.',
      icon: <FaBook size={28} />,
    },
    {
      title: 'Digital Resources',
      description: 'Access to e-books, online databases, and educational software on our dedicated computer terminals.',
      icon: <FaLaptop size={28} />,
    },
    {
      title: 'Collaborative Spaces',
      description: 'Quiet zones for study and group areas for projects and discussions.',
      icon: <FaUsers size={28} />,
    },
    {
      title: 'Extended Hours',
      description: 'Open from 8:00 AM to 5:00 PM on weekdays.',
      icon: <FaClock size={28} />,
    },
  ];

  const libraryRules = [
    'Maintain silence and decorum at all times.',
    'No food or beverages are allowed inside.',
    'Return books on or before due date.',
    'Handle all materials with care.',
    'Mobile phones must be on silent.',
  ];

  return (
    <div>
      <AboutHero />

      {/* Introduction Section */}
      <section className="py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                A Gateway to Knowledge
              </h2>
              <p className="mt-4 text-lg leading-7 text-gray-600">
                The library at Scholora is more than just a collection of books; it's a hub for learning, research, and collaboration. 
              </p>
            </div>
            <div>
              <img
                src={p9}
                alt="School Library"
                className="w-full h-90 rounded-xl object-cover shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              What We Offer
            </h2>
          </div>
          <div className="mx-auto mt-8 grid max-w-lg grid-cols-1 gap-6 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {libraryFeatures.map((feature) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Rules Section */}
      <section className="py-8 sm:py-10">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
            Rules & Regulations
          </h2>
          <ul className="mt-6 list-disc space-y-3 pl-6 text-lg text-gray-700">
            {libraryRules.map((rule, index) => (
              <li key={index}>{rule}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default LibraryPage;

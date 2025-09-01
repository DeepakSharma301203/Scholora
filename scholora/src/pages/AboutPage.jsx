
import { FaUserTie } from 'react-icons/fa'; // Using an icon for profiles
import p3 from '../assets/p3.jpg';

// NEW: Sub-component for the new hero section with a background image
  const AboutHero = () => (
    // INCREASED: Height of the hero section for a bigger feel
    <section className="relative h-[60vh] min-h-[400px] w-full bg-cover bg-center text-white">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${p3})` }}
      ></div>
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
          Why Scholora
        </h1>
        <p className="mt-2 max-w-2xl text-lg text-gray-200">
          Scholora empowers its students to Discover Themselves
        </p>
      </div>
    </section>
  );


  // Sub-component for a single leadership profile card
  const ProfileCard = ({ name, title, imageUrl }) => (
    <div className="text-center">
      <img
        className="mx-auto h-48 w-48 rounded-full object-cover shadow-lg"
        src={imageUrl}
        alt={`Photo of ${name}`}
      />
      <h3 className="mt-6 text-xl font-bold text-gray-900">{name}</h3>
      <p className="text-blue-600">{title}</p>
    </div>
  );

  function AboutPage() {
    // Placeholder data for leadership profiles
    const leadershipTeam = [
      {
        name: 'Dr. Priya Sharma',
        title: 'Founder & Chairperson',
        imageUrl: 'https://placehold.co/400x400/E2E8F0/4A5568?text=Profile',
      },
      {
        name: 'Mr. Rajesh Verma',
        title: 'Principal',
        imageUrl: 'https://placehold.co/400x400/E2E8F0/4A5568?text=Profile',
      },
      {
        name: 'Mrs. Anjali Desai',
        title: 'Vice Principal',
        imageUrl: 'https://placehold.co/400x400/E2E8F0/4A5568?text=Profile',
      },
    ];

    return (
      <div>
        {/* Use the new AboutHero component */}
        <AboutHero />

        {/* EDITED: Philosophy Section with more details and reduced spacing */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Scholora - The Best School for Your Child
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                At Scholora, we understand that each child is born with unique talents and dreams. As pioneers of a holistic schooling environment, we provide a specially curated curriculum that blends rigorous academics with diverse co-curricular and extracurricular programs. Our passionate educators, state-of-the-art infrastructure, and empowering environment are all designed to ignite curiosity, inspire creativity, and build the confidence our students need to discover and achieve their true potential.
              </p>
            </div>
          </div>
        </section>

        {/* NEW: Added a dedicated Mission and Vision section */}
        <section className="bg-gray-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 text-center lg:grid-cols-2 lg:text-left">
              <div>
                <h3 className="text-2xl font-bold text-blue-600">Our Mission</h3>
                <p className="mt-4 text-lg text-gray-600">
                  To create a safe, inclusive, and stimulating learning environment. We are committed to fostering intellectual curiosity, critical thinking, and a passion for lifelong learning through a balanced curriculum and dedicated mentorship.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-blue-600">Our Vision</h3>
                <p className="mt-4 text-lg text-gray-600">
                  To be a leading institution in providing a transformative education that nurtures socially responsible leaders of tomorrow, equipped with the skills and mindset to thrive in a globalized world.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EDITED: Leadership Section with reduced spacing */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Meet Our Leadership
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              Our dedicated leadership team is committed to upholding the values of Scholora and ensuring every student receives the best possible education.
            </p>
            <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-12 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              {leadershipTeam.map((person) => (
                <ProfileCard
                  key={person.name}
                  name={person.name}
                  title={person.title}
                  imageUrl={person.imageUrl}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  export default AboutPage;
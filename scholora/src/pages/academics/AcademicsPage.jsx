import { Link } from 'react-router-dom';
import { academicData } from './_data';
import p6 from '../../assets/p6.jpg';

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
        Academics
      </h1>
      <p className="mt-2 max-w-2xl text-lg text-gray-200">
        Scholora empowers its students to Discover Themselves
      </p>
    </div>
  </section>
);

function AcademicsPage() {
  const classes = Object.values(academicData);

  return (
    <div>
      <AboutHero />
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <h2 className="text-center text-3xl font-bold">Our Programmes</h2>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {classes.map((cls) => (
            <Link
              key={cls.id}
              to={`/academics/${cls.id}`}
              className="block rounded-lg border p-6 shadow-sm transition hover:border-blue-600 hover:shadow-lg"
            >
              <h3 className="text-xl font-bold text-blue-600">{cls.name}</h3>
              <p className="mt-2 text-gray-600">{cls.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AcademicsPage;
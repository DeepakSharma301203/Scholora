import p4 from '../assets/p4.jpg';
import learning from '../assets/learning.jpg';
import arts from '../assets/arts.jpg';
import club from '../assets/club.jpg';
import playing from '../assets/playing.jpg';

const AboutHero = () => (
  <section className="relative h-[60vh] min-h-[400px] w-full bg-cover bg-center text-white">
    {/* Background Image */}
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${p4})` }}
    ></div>
    {/* Overlay for better text readability */}
    <div className="absolute inset-0 bg-black/40"></div>
    {/* Content */}
    <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
        Student's Life
      </h1>
      <p className="mt-2 max-w-2xl text-lg text-gray-200">
        Scholora empowers its students to Discover Themselves
      </p>
    </div>
  </section>
);

// Reusable component
const ActivitySection = ({ title, description, imageUrl, imageSide = 'left' }) => {
  const imageOrderClass = imageSide === 'right' ? 'lg:order-last' : '';

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* Image */}
        <div className={`flex justify-center ${imageOrderClass}`}>
          <img
            src={imageUrl}
            alt={title}
            className="h-96 w-full max-w-md rounded-xl object-cover shadow-lg"
          />
        </div>
        {/* Text */}
        <div className="text-center lg:text-left">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            {title}
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">{description}</p>
        </div>
      </div>
    </div>
  );
};

function StudentLifePage() {
  const activities = [
    {
      title: 'Interactive Learning',
      description:
        'Our classrooms are vibrant hubs of activity, where students engage in collaborative projects, hands-on experiments, and discussions that bring learning to life. We foster an environment that encourages questions and exploration.',
      imageUrl: learning,
      side: 'left',
    },
    {
      title: 'Sports & Athletics',
      description:
        'Physical education is a cornerstone of our curriculum. From team sports like basketball and football to individual disciplines like athletics and swimming, we provide top-tier facilities and coaching to promote a healthy and active lifestyle.',
      imageUrl: playing,
      side: 'right',
    },
    {
      title: 'Arts & Culture',
      description:
        'Creativity flourishes at Scholora. Our arts program includes music, dance, drama, and visual arts, giving students numerous platforms to express themselves, showcase their talents, and appreciate diverse cultural forms.',
      imageUrl: arts,
      side: 'left',
    },
    {
      title: 'Clubs & Societies',
      description:
        'Beyond the classroom, students can join a wide range of clubs, from robotics and coding to debate and environmental conservation. These societies help students pursue their passions and develop leadership skills.',
      imageUrl: club,
      side: 'right',
    },
  ];

  return (
    <div>
      <AboutHero />
      {activities.map((activity, index) => (
        <div
          key={activity.title}
          className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
        >
          <ActivitySection
            title={activity.title}
            description={activity.description}
            imageUrl={activity.imageUrl}
            imageSide={activity.side}
          />
        </div>
      ))}
    </div>
  );
}

export default StudentLifePage;

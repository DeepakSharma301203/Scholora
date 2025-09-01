import { 
  FaDesktop, FaShieldAlt, FaBriefcase, FaUniversity, 
  FaHeartbeat, FaBookOpen, FaPlusSquare, FaBus 
} from 'react-icons/fa';
import p2 from '../../assets/p2.jpg'; // Assuming you have an image at this path

const features = [
  { name: 'Digital Ecosystem', icon: <FaDesktop size={28} /> },
  { name: 'Certified Safe School', icon: <FaShieldAlt size={28} /> },
  { name: 'Career Guidance', icon: <FaBriefcase size={28} /> },
  { name: 'University Tie Ups', icon: <FaUniversity size={28} /> },
  { name: 'Centre of Well Being', icon: <FaHeartbeat size={28} /> },
  { name: 'Library', icon: <FaBookOpen size={28} /> },
  { name: 'Professional Infirmary', icon: <FaPlusSquare size={28} /> },
  { name: 'Transport', icon: <FaBus size={28} /> },
];

function EcosystemSection() {
  return (
    // Reduced top padding from py-24 to pt-0
    <section className="bg-blue-500 pt-0 pb-0 sm:pb-0">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">
    <div className="overflow-hidden rounded-2xl bg-blue-500">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Left Image */}
        <div className="hidden scale-90 md:block overflow-hidden rounded-3xl">
          <img
            src={p2}
            alt="Students walking to a school bus"
            className="h-full w-full object-cover [clip-path:inset(3px)]"
          />
        </div>

        {/* Right Content */}
        <div className="flex flex-col justify-center p-8 md:p-12">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Scholora EcoSystem
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 text-white sm:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.name} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg bg-white/20">
                  {feature.icon}
                </div>
                <p className="mt-3 text-sm font-semibold">{feature.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

  );
}

export default EcosystemSection;
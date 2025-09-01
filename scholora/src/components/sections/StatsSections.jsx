import { FaChevronLeft, FaChevronRight, FaUserGraduate, FaChalkboardTeacher, FaDesktop, FaBus } from 'react-icons/fa';

const stats = [
  { value: '10K+', label: 'Students', icon: <FaUserGraduate size={24} /> },
  { value: '300', label: 'Educators', icon: <FaChalkboardTeacher size={24} /> },
  { value: '40+', label: 'Digital Classes', icon: <FaDesktop size={24} /> },
  { value: '90+', label: 'GPS Buses', icon: <FaBus size={24} /> },
];

function StatsSection() {
  return (
    // Adjusted position to be lower (-bottom-16)
    <div className="absolute left-1/2 w-full max-w-6xl -translate-x-1/2 px-4 bottom-[-4cm]">
      {/* Decreased padding (p-6) to reduce height */}
      <div className="rounded-xl bg-white p-6 shadow-lg md:p-8">
        <div className="flex items-center justify-between">
          \
          
          <div className="grid w-full grid-cols-2 gap-4 text-center md:grid-cols-4">
            {stats.map((stat) => (
              // The 'group' class enables group-hover effects on child elements
              <div key={stat.label} className="group cursor-pointer rounded-lg p-4 transition-all duration-300 hover:bg-blue-500">
                {/* Icon: Hidden by default, appears on hover */}
                <div className="mb-2 flex h-8 justify-center text-blue-500 opacity-0 transition-opacity duration-300 group-hover:text-white group-hover:opacity-100">
                  {stat.icon}
                </div>
                
                {/* Stat Value */}
                <p className="text-3xl font-bold text-blue-500 transition-colors duration-300 group-hover:text-white md:text-4xl">
                  {stat.value}
                </p>
                
                {/* Stat Label: Lighter text color */}
                <p className="mt-1 text-sm font-semibold text-gray-400 transition-colors duration-300 group-hover:text-white-900">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          
        </div>
      </div>
    </div>
  );
}

export default StatsSection;
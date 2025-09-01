import { Link } from 'react-router-dom';
import heroVideo from '../../assets/profileVideo.mp4';
import StatsSection from './StatsSections'; // Import the stats section

function HeroSection() {
  return (
    // Adjusted mb-16 (margin-bottom) to match the new stats bar position
    // Changed overflow-hidden to overflow-visible to allow the stats bar to show
    <section className="relative mb-16 flex h-[60vh] min-h-[500px] w-full items-center justify-center overflow-visible text-white md:h-[85vh]">
      <video
        src={heroVideo}
        autoPlay
        loop
        muted
        playsInline
        className="absolute left-0 top-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/30"></div>
      <div className="relative z-10 text-center">
         <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
          Nurturing Minds, Shaping Futures
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-200 md:text-xl">
          Welcome to Scholora, where we provide a world-class education.
        </p>
      </div>
      <Link
        to="/admissions"
        className="fixed right-0 bottom-8 z-30 cursor-pointer rounded-l-md bg-yellow-400 px-2 py-4 text-center font-semibold text-black shadow-lg transition-all hover:bg-yellow-500"
      >
        <div style={{ writingMode: 'vertical-rl' }} className="rotate-180 text-sm tracking-normal">
          ADMISSION ENQUIRY
        </div>
      </Link>

      {/* Render the StatsSection inside the HeroSection for positioning */}
      <StatsSection />
    </section>
  );
}

export default HeroSection;
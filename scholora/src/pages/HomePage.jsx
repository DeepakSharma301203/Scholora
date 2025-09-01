import HeroSection from '../components/sections/HeroSection';
import DiscoverSection from '../components/sections/DiscoverSection';
import EcosystemSection from '../components/sections/EcosystemSection';
import TestimonialsSection from '../components/sections/Testimonials';
import FaqSection from '../components/sections/FaqSection';


function HomePage() {
  return (
    <div>
      <HeroSection />
      <br />  
      <br/>
      <DiscoverSection />
      <EcosystemSection />
      <TestimonialsSection />
      <FaqSection />
      {/* Placeholder for the next section. */}
      
    </div>
  );
}

export default HomePage;
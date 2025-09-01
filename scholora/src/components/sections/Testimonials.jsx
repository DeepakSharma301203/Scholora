/*
File Location: /frontend/src/components/sections/TestimonialsSection.jsx
Purpose: Displays parent or student testimonials in a clean, card-based layout.
*/
import { useState } from 'react'; // Import useState for managing slider state
import { FaQuoteRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// Expanded placeholder data for the testimonials.
const testimonials = [
  {
    name: 'Deepak Jaiswal',
    location: 'Scholora ',
    quote: '"Scholora excels in providing excellent exposure and well-organized academic programs. The recent LEO Program showcased students\' creativity. I\'m grateful to the teachers, coordinator, and principal for nurturing my child."',
  },
  {
    name: 'Richa Pareek',
    location: 'Scholora ',
    quote: 'Associated with Scholora North Campus for 9 years, I\'ve seen my daughter thrive in a safe, disciplined, and progressive environment. With excellent teachers and infrastructure, it\'s the best choice.',
  },
  {
    name: 'Amit Sharma',
    location: 'Scholora ',
    quote: 'The focus on both academic and personal development is what sets Scholora apart. The faculty is incredibly supportive, and the facilities are top-notch. My son has become so much more confident since joining.',
  },
  {
    name: 'Priya Singh',
    location: 'Scholora ',
    quote: 'A fantastic school with a global outlook. The emphasis on technology and modern teaching methods is impressive. We are very happy with our decision to enroll our daughter at Scholora.',
  },
  {
    name: 'Rajesh Kumar',
    location: 'Scholora ',
    quote: 'The sports facilities are outstanding, providing a great balance to the rigorous academic schedule. The coaches are professional and have helped my son excel in his chosen sport.',
  },
  {
    name: 'Anjali Mehta',
    location: 'Scholora',
    quote: 'The school\'s commitment to community service and social responsibility is commendable. It\'s teaching our children to be not just good students, but good citizens of the world.',
  },
  {
    name: 'Vikram Batra',
    location: 'Scholora     ',
    quote: 'From the administrative staff to the teachers, everyone is so approachable and helpful. Communication with parents is excellent, and we always feel informed about our child\'s progress.',
  },
  {
    name: 'Sunita Reddy',
    location: 'Scholora ',
    quote: 'The creative arts program is simply wonderful. My daughter has discovered a passion for painting and drama, thanks to the encouragement and guidance of her talented teachers.',
  },
];

// A simple placeholder for the logo shown in the card
// const TestimonialLogo = () => (
//   <div className="h-16 w-16 flex-shrink-0 rounded-full bg-blue-100 flex items-center justify-center">
//     <span className="text-blue-600 font-bold text-lg">LOGO</span>
//   </div>
// );

function TestimonialsSection() {
  // State to track the current active testimonial index
  const [currentIndex, setCurrentIndex] = useState(0);

  // Function to go to the next slide
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  // Function to go to the previous slide
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Voices of <span className="text-blue-600">Trust</span>
          </h2>
        </div>
        
        {/* Slider Container */}
        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* Overflow container to hide other slides */}
          <div className="overflow-hidden">
            {/* Slider track that moves left/right */}
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {/* Each testimonial is a full-width slide */}
              {testimonials.map((testimonial) => (
                <div key={testimonial.name} className="w-full flex-shrink-0 px-4">
                  {/* CORRECTED: Added min-h-[300px] to set a fixed height for the card */}
                  <div className="relative min-h-[300px] rounded-2xl border-2 border-blue-200 bg-white p-8 shadow-sm">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xl font-bold text-gray-900">{testimonial.name}</p>
                        <p className="text-sm text-gray-600">{testimonial.location}</p>
                      </div>
                      {/* <TestimonialLogo /> */}
                    </div>
                    {/* CORRECTED: Added pr-10 to give text space from the icon */}
                    <p className="mt-6 pr-10 text-gray-700">{testimonial.quote}</p>
                    {/* CORRECTED: Moved icon down with bottom-6 */}
                    <FaQuoteRight className="absolute bottom-6 right-8 text-5xl text-blue-100" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 transform rounded-full bg-white p-3 shadow-md transition hover:bg-gray-100"
            aria-label="Previous testimonial"
          >
            <FaChevronLeft className="text-blue-600" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 transform rounded-full bg-white p-3 shadow-md transition hover:bg-gray-100"
            aria-label="Next testimonial"
          >
            <FaChevronRight className="text-blue-600" />
          </button>
        </div>

        {/* Functional Pagination Dots */}
        <div className="mt-16 flex justify-center space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-3 w-3 rounded-full transition-colors duration-300 ${
                currentIndex === index ? 'bg-blue-600' : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;

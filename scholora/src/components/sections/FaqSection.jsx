import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqData = [
  {
    question: "Where are Scholora schools located?",
    answer:
      "Scholora has a network of eighteen K-12 schools across Mumbai, Pune, Bengaluru, Hyderabad and Surat. Our campuses in Bangalore are in places like Chimney Hills, Yelahanka, Bannerghatta, Whitefield, HSR, and Electronic City.",
  },
  {
    question: "Why Choose Scholora?",
    answer:
      "We provide a holistic schooling environment with a specially curated curriculum, passionate educators, state-of-the-art infrastructure, and a focus on igniting curiosity and creativity in every student.",
  },
  {
    question: "How can I apply for admission to Scholora?",
    answer:
      "You can start the admission process by filling out the enquiry form on our website. Our admissions counselors will then get in touch with you to guide you through the subsequent steps, which include a campus visit and an interaction with the student.",
  },
  {
    question: "How can I get in touch with Scholora for more information?",
    answer:
      'For more information, you can visit the "Contact Us" page on our website, where you will find our phone numbers, email addresses, and a contact form. We welcome you to reach out with any questions you may have.',
  },
  {
    question: "What are the programmes offered by Scholora?",
    answer:
      "Scholora offers a comprehensive range of academic programs from Kindergarten to Grade 12, following both CBSE and ICSE curricula, depending on the campus location. We also offer a wide variety of co-curricular and extra-curricular activities.",
  },
];

function FaqItem({ item }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/20 py-6">
      <button
        className="flex w-full items-center justify-between text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-semibold">{item.question}</span>
        <span>{isOpen ? <FaMinus /> : <FaPlus />}</span>
      </button>

      {/* Animated Answer */}
      <div
        className={`grid transition-all duration-500 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden pr-8 text-gray-200">
          <p>{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

function FaqSection() {
  return (
    <section className="bg-blue-500 text-white">
      <div className="mx-auto max-w-4xl px-6 py-24 sm:py-32 lg:px-8">
        <h2 className="text-center text-4xl font-bold">FAQ's</h2>
        <div className="mt-12">
          {faqData.map((item, index) => (
            <FaqItem key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;

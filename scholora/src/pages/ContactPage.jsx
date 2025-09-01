import { useState } from 'react';

// Reusable Info Card
const InfoCard = ({ icon, title, children }) => (
  <div className="rounded-2xl bg-white p-8 text-center shadow-md transition-transform hover:scale-105 hover:shadow-xl">
    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600">
      {icon}
    </div>
    <h3 className="mt-5 text-xl font-semibold text-gray-900">{title}</h3>
    <div className="mt-3 text-gray-600 leading-relaxed">{children}</div>
  </div>
);

// SVG Icons to remove the dependency on 'react-icons'
const MapMarkerIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C7.589 0 4 3.589 4 8c0 4.411 8 16 8 16s8-11.589 8-16c0-4.411-3.589-8-8-8zm0 12c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"></path></svg>
);

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"></path></svg>
);

const EnvelopeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"></path></svg>
);


function ContactPage() {
    // --- IMPORTANT ---
    // Replace this with your WhatsApp phone number, including the country code, but with no '+' or spaces.
    // For example, if your number is +91 12345 67890, you would enter '911234567890'.
    const YOUR_WHATSAPP_NUMBER = '918791588930'; // <--  REPLACE WITH YOUR NUMBER

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        message: '',
    });
    const [status, setStatus] = useState(''); // To display success or error messages

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevents the browser from reloading the page
        
        // Create the message string from the form data
        const messageText = `*New Contact Form Submission*\n\n*Full Name:*\n${formData.fullName}\n\n*Email Address:*\n${formData.email}\n\n*Message:*\n${formData.message}`;

        // Encode the message for a URL
        const encodedMessage = encodeURIComponent(messageText);

        // Create the WhatsApp "Click to Chat" URL
        const whatsappUrl = `https://wa.me/${YOUR_WHATSAPP_NUMBER}?text=${encodedMessage}`;

        // Open the URL in a new tab
        window.open(whatsappUrl, '_blank');

        // Provide feedback to the user and clear the form
        setStatus('Redirecting to WhatsApp...');
        setFormData({ fullName: '', email: '', message: '' });
    };


  return (
    <div className="bg-gray-50">
      {/* Contact Info Section */}
      <section className="pt-12 sm:pt-16 pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl inline-block relative">
              Get in Touch
              <span className="absolute left-0 -bottom-2 h-1 w-full bg-blue-500 rounded-full animate-pulse"></span>
            </h2>
            <p className="mt-5 text-lg text-gray-600">
              We're here to help and answer any question you might have.
              <br /> Drop us a message, call, or visit our office.
            </p>
          </div>

          {/* Info Cards */}
          <div className="mx-auto mt-20 grid max-w-lg grid-cols-1 gap-10 md:max-w-none md:grid-cols-3">
            <InfoCard 
              icon={<MapMarkerIcon />} 
              title="Our Address"
            >
              <p>Scholora School</p>
              <p>Gangoh, 247341</p>
              <a 
                href="https://www.google.com/maps/dir/?api=1&destination=29.7726,77.2566" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-3 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-700 transition"
              >
                Get Directions
              </a>
            </InfoCard>

            <InfoCard icon={<PhoneIcon />} title="Call Us">
              <p>Admissions: +91 12345 67890</p>
              <p>Office: +91 98765 43210</p>
              <a
                href="tel:+911234567890"
                className="mt-3 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700"
              >
                Call Now
              </a>
            </InfoCard>

            <InfoCard icon={<EnvelopeIcon />} title="Email Us">
              <p>admissions@scholora.ai</p>
              <p>info@scholora.ai</p>
              <a
                href="mailto:admissions@scholora.ai"
                className="mt-3 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700"
              >
                Send Email
              </a>
            </InfoCard>
          </div>
        </div>
      </section>

      {/* Contact Form + Map Section */}
      <section className="relative bg-white pt-12 sm:pt-16 pb-24 sm:pb-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-blue-50 to-white"></div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-20 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl inline-block relative">
                Send us a Message
                <span className="absolute left-0 -bottom-2 h-1 w-3/4 bg-blue-500 rounded-full"></span>
              </h2>
              <p className="mt-4 text-gray-600">
                Fill out the form and our team will get back to you within 24
                hours.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-10 space-y-6 bg-gray-50 p-8 rounded-2xl shadow-lg"
              >
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    id="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="mt-2 block w-full rounded-lg border-gray-300 bg-white px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-2 block w-full rounded-lg border-gray-300 bg-white px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    placeholder="example@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="mt-2 block w-full rounded-lg border-gray-300 bg-white px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    placeholder="Write your message..."
                  ></textarea>
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-blue-600 px-6 py-3 text-lg font-semibold text-white shadow-md transition hover:bg-blue-700 hover:shadow-lg"
                  >
                    Submit
                  </button>
                </div>
                {status && <p className="text-center text-sm text-gray-500 pt-4">{status}</p>}
              </form>
            </div>

            {/* Map */}
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl inline-block relative">
                Find Us Here
                <span className="absolute left-0 -bottom-2 h-1 w-1/2 bg-blue-500 rounded-full"></span>
              </h2>
              <div className="mt-8 h-96 w-full overflow-hidden rounded-2xl shadow-lg ring-1 ring-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29552.0!2d77.2630!3d29.7800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDQ2JzQ4LjAiTiA3N8KwMTUnMDYuMCJF!5e0!3m2!1sen!2sin!4v1693243200000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Map Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;


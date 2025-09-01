import { Link } from 'react-router-dom';
// Importing icons from the react-icons library
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';


const Logo = () => (
  <Link to="/" className="text-2xl font-bold text-white">
    Scholora
  </Link>
);

function Footer() {
  const quickLinks = [
    { href: '/about', label: 'About Us' },
    { href: '/admissions', label: 'Admissions' },
    { href: '/academics', label: 'Academics' },
    { href: '/careers', label: 'Careers' },
    { href: '/contact', label: 'Contact Us' },
  ];

  const socialLinks = [
    { href: '#', icon: <FaFacebook /> },
    { href: '#', icon: <FaTwitter /> },
    { href: '#', icon: <FaInstagram /> },
    { href: '#', icon: <FaLinkedin /> },
  ];

  return (
    <footer className="bg-white-900 text-black">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* About Section */}
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 text-gray-800">
              Fostering a vibrant community of learners and innovators, dedicated to academic excellence and personal growth.
            </p>
            <div className="mt-6 flex space-x-4">
              {socialLinks.map((link, index) => (
                <a key={index} href={link.href} className="text-gray-600 transition hover:text-black">
                  <span className="sr-only">Social Media</span>
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-2 lg:grid-cols-3">
            <div>
              <p className="font-bold">Quick Links</p>
              <ul className="mt-4 space-y-2 text-sm">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-gray-600 transition hover:text-black">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-bold">For Students</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link to="/login" className="text-gray-600 transition hover:text-black">ERP Login</Link></li>
                <li><a href="/library" className="text-gray-600 transition hover:text-black">Library</a></li>
                <li><a href="/student-life" className="text-gray-600 transition hover:text-black">Student Life</a></li>
              </ul>
            </div>
            <div>
              <p className="font-bold">Contact Us</p>
              <ul className="mt-4 space-y-2 text-sm text-gray-600">
                <li>123 University Campus, Knowledge City</li>
                <li>admissions@scholora.ai</li>
                <li>+91 12345 67890</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-12 border-t border-gray-600 pt-8 text-center text-sm text-black-400">
          <p>&copy; {new Date().getFullYear()} Scholora Educational Trust. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
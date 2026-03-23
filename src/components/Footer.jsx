import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube } from 'lucide-react';

/**
 * Footer Component
 * Site links, contact info, social icons, copyright
 */
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="font-heading text-2xl font-bold text-white">
              Farmhouse<span className="text-teal">Resort</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              A boutique guesthouse nestled on the shores of Phewa Lake, Pokhara.
              Experience warm Nepali hospitality with stunning mountain views.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              {[
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Youtube, href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2.5 bg-gray-800 rounded-full hover:bg-terracotta transition-colors duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { to: '/rooms', label: 'Our Rooms' },
                { to: '/amenities', label: 'Amenities' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/booking', label: 'Book Now' },
                { to: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm hover:text-terracotta-light transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="text-teal mt-0.5 shrink-0" />
                <span>Lakeside-6, Baidam<br />Pokhara, Nepal 33700</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone size={16} className="text-teal shrink-0" />
                <a href="tel:+97761234567" className="hover:text-terracotta-light transition-colors">
                  +977 61-234567
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-teal shrink-0" />
                <a href="mailto:info@farmhouseresort.com" className="hover:text-terracotta-light transition-colors">
                  info@farmhouseresort.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Newsletter
            </h4>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe for special offers and travel tips.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-teal transition-colors"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-terracotta text-white text-sm font-semibold rounded-lg hover:bg-terracotta-dark transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Farmhouse Resort. All rights reserved.</p>
          <p>Designed with ❤️ in Pokhara, Nepal</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

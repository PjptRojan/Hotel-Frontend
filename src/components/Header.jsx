import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, DollarSign } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

/**
 * Header Component
 * - Transparent on top, solid white on scroll
 * - Mobile hamburger navigation
 * - Currency toggle button (NPR ↔ USD)
 */
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { currency, toggleCurrency } = useCurrency();

  // Track scroll position for header style change
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/rooms', label: 'Rooms' },
    { to: '/amenities', label: 'Amenities' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/contact', label: 'Contact' },
  ];

  const linkClass = ({ isActive }) =>
    `relative py-1 text-sm font-medium transition-colors duration-300 ${
      isActive
        ? 'text-terracotta'
        : isScrolled
        ? 'text-gray-700 hover:text-terracotta'
        : 'text-white hover:text-cream-dark'
    } after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-terracotta after:transition-all after:duration-300 ${
      isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to="/"
            className={`font-heading text-xl lg:text-2xl font-bold transition-colors duration-300 ${
              isScrolled || isMobileMenuOpen ? 'text-terracotta' : 'text-white'
            }`}
            onClick={closeMobileMenu}
          >
            Farmhouse<span className="text-teal">Resort</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}

            {/* Currency Toggle */}
            <button
              onClick={toggleCurrency}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-300 ${
                isScrolled
                  ? 'border-terracotta text-terracotta hover:bg-terracotta hover:text-white'
                  : 'border-white/60 text-white hover:bg-white/20'
              }`}
              title="Toggle Currency"
            >
              <DollarSign size={14} />
              {currency}
            </button>

            {/* Book Now CTA */}
            <Link
              to="/booking"
              className="px-5 py-2 bg-terracotta text-white text-sm font-semibold rounded-full hover:bg-terracotta-dark transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Book Now
            </Link>
          </nav>

          {/* Mobile: Currency + Hamburger */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={toggleCurrency}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all duration-300 ${
                isScrolled || isMobileMenuOpen
                  ? 'border-terracotta text-terracotta'
                  : 'border-white/60 text-white'
              }`}
            >
              <DollarSign size={12} />
              {currency}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 transition-colors duration-300 ${
                isScrolled || isMobileMenuOpen ? 'text-gray-700' : 'text-white'
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="bg-white/95 backdrop-blur-md border-t border-gray-100 px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-terracotta/10 text-terracotta'
                    : 'text-gray-700 hover:bg-cream hover:text-terracotta'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/booking"
            onClick={closeMobileMenu}
            className="block px-4 py-3 mt-2 bg-terracotta text-white text-sm font-semibold rounded-lg text-center hover:bg-terracotta-dark transition-colors"
          >
            Book Now
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;

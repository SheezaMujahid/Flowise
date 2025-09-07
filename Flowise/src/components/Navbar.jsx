import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll event to change navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when a link is clicked
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className={`text-2xl font-bold transition-colors ${isScrolled ? 'text-indigo-600' : 'text-white'}`}>
              Flowise
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="#features" 
              className={`px-3 py-2 text-sm font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-indigo-600' : 'text-white hover:text-indigo-200'}`}
            >
              Features
            </a>
            <a 
              href="#pricing" 
              className={`px-3 py-2 text-sm font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-indigo-600' : 'text-white hover:text-indigo-200'}`}
            >
              Pricing
            </a>
            <a 
              href="#testimonials" 
              className={`px-3 py-2 text-sm font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-indigo-600' : 'text-white hover:text-indigo-200'}`}
            >
              Testimonials
            </a>
            <a 
              href="#faq" 
              className={`px-3 py-2 text-sm font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-indigo-600' : 'text-white hover:text-indigo-200'}`}
            >
              FAQ
            </a>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="#" 
              className={`px-3 py-2 text-sm font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-indigo-600' : 'text-white hover:text-indigo-200'}`}
            >
              Sign In
            </a>
            <a 
              href="#" 
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-sm ${isScrolled ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-white text-indigo-600 hover:bg-indigo-50'}`}
            >
              Get Started
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 transition-colors ${isScrolled ? 'text-gray-700 hover:text-indigo-600 hover:bg-gray-100' : 'text-white hover:text-indigo-200 hover:bg-white/10'}`}
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {/* Icon when menu is closed */}
              <svg
                className={`h-6 w-6 ${isMenuOpen ? 'hidden' : 'block'}`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              {/* Icon when menu is open */}
              <svg
                className={`h-6 w-6 ${isMenuOpen ? 'block' : 'hidden'}`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-100 max-h-96' : 'opacity-0 max-h-0 overflow-hidden'}`}>
        <div className={`px-2 pt-2 pb-3 space-y-1 ${isScrolled ? 'bg-white shadow-lg' : 'bg-indigo-900/95 backdrop-blur-sm'}`}>
          <a
            href="#features"
            className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50' : 'text-white hover:text-indigo-200 hover:bg-white/10'}`}
            onClick={handleLinkClick}
          >
            Features
          </a>
          <a
            href="#pricing"
            className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50' : 'text-white hover:text-indigo-200 hover:bg-white/10'}`}
            onClick={handleLinkClick}
          >
            Pricing
          </a>
          <a
            href="#testimonials"
            className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50' : 'text-white hover:text-indigo-200 hover:bg-white/10'}`}
            onClick={handleLinkClick}
          >
            Testimonials
          </a>
          <a
            href="#faq"
            className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50' : 'text-white hover:text-indigo-200 hover:bg-white/10'}`}
            onClick={handleLinkClick}
          >
            FAQ
          </a>
          <div className={`pt-4 pb-3 ${isScrolled ? 'border-t border-gray-200' : 'border-t border-white/20'}`}>
            <a
              href="#"
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50' : 'text-white hover:text-indigo-200 hover:bg-white/10'}`}
              onClick={handleLinkClick}
            >
              Sign In
            </a>
            <a
              href="#"
              className={`block px-3 py-2 rounded-md text-base font-medium mt-2 transition-colors ${isScrolled ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-white text-indigo-600 hover:bg-indigo-50'}`}
              onClick={handleLinkClick}
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
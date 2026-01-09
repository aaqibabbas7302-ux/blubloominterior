import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import { useCursor } from '../../context/CursorContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { setCursorType } = useCursor();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Close mobile menu when route changes
    setIsMenuOpen(false);
  }, [location]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-3 bg-neutral-900/80 backdrop-blur-md' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link 
          to="/" 
          className="text-xl md:text-2xl font-light tracking-wider text-white"
          onMouseEnter={() => setCursorType('hover')}
          onMouseLeave={() => setCursorType('default')}
        >
          Blubloom Interiors
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center">
          <ul className="flex mr-6">
            {['Explore', 'Projects', 'Disciplines', 'News'].map((item) => (
              <li key={item} className="mx-5">
                <Link
                  to={item === 'Explore' ? '/' : `/${item.toLowerCase()}`}
                  className={`text-sm uppercase tracking-wider transition-all duration-300 hover:text-primary ${
                    location.pathname === (item === 'Explore' ? '/' : `/${item.toLowerCase()}`) 
                      ? 'text-primary' 
                      : 'text-white'
                  }`}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
          
          <ul className="flex">
            {['Sustainability', 'Digital Future', 'About Us', 'Contact Us'].map((item) => (
              <li key={item} className="mx-5">
                <Link
                  to={`/${item.toLowerCase().replace(' ', '-')}`}
                  className={`text-sm uppercase tracking-wider transition-all duration-300 hover:text-primary ${
                    location.pathname === `/${item.toLowerCase().replace(' ', '-')}` 
                      ? 'text-primary' 
                      : 'text-white'
                  }`}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
          
          <button
            className="ml-6 text-white hover:text-primary transition-colors duration-300"
            aria-label="Search"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
          >
            <Search size={20} />
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          onMouseEnter={() => setCursorType('hover')}
          onMouseLeave={() => setCursorType('default')}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 bg-neutral-900/95 backdrop-blur-lg z-40 flex flex-col justify-center items-center md:hidden transition-transform duration-500 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav>
          <ul className="flex flex-col items-center space-y-8">
            {['Explore', 'Projects', 'Disciplines', 'Sustainability', 'Digital Future', 'About Us', 'Contact Us', 'News'].map((item) => (
              <li key={item}>
                <Link
                  to={item === 'Explore' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                  className={`text-2xl font-light tracking-wider hover:text-primary transition-colors duration-300 ${
                    location.pathname === (item === 'Explore' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`) 
                      ? 'text-primary' 
                      : 'text-white'
                  }`}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  {item}
                </Link>
              </li>
            ))}
            <li>
              <button
                className="text-2xl font-light tracking-wider text-white hover:text-primary transition-colors duration-300 flex items-center"
                aria-label="Search"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
              >
                <Search size={20} className="mr-2" />
                Search
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
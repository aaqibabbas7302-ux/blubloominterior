import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from 'lucide-react';
import { useCursor } from '../../context/CursorContext';

const Footer: React.FC = () => {
  const { setCursorType } = useCursor();
  
  const onMouseEnter = () => setCursorType('hover');
  const onMouseLeave = () => setCursorType('default');

  return (
    <footer className="bg-neutral-900 text-white py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Brief */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-serif tracking-wider mb-6">Blubloom Interiors</h2>
            <p className="text-neutral-400 mb-6">
              Crafting exceptional spaces through innovative design and architecture.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition-colors"
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition-colors"
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition-colors"
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-medium mb-6">Navigation</h3>
            <ul className="space-y-4">
              <li>
                <NavLink 
                  to="/" 
                  className="text-neutral-400 hover:text-white transition-colors"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/projects" 
                  className="text-neutral-400 hover:text-white transition-colors"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                >
                  Projects
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/about-us" 
                  className="text-neutral-400 hover:text-white transition-colors"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/team" 
                  className="text-neutral-400 hover:text-white transition-colors"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                >
                  Team
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/awards" 
                  className="text-neutral-400 hover:text-white transition-colors"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                >
                  Awards
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/news" 
                  className="text-neutral-400 hover:text-white transition-colors"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                >
                  News
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-medium mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={20} className="text-accent mt-1 mr-3" />
                <span className="text-neutral-400">
                  123 Design Avenue<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="text-accent mr-3" />
                <a 
                  href="tel:+12125551234" 
                  className="text-neutral-400 hover:text-white transition-colors"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                >
                  +1 (212) 555-1234
                </a>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="text-accent mr-3" />
                <a 
                  href="mailto:info@blubloominteriors.com" 
                  className="text-neutral-400 hover:text-white transition-colors"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                >
                  info@blubloominteriors.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-medium mb-6">Newsletter</h3>
            <p className="text-neutral-400 mb-4">Subscribe to receive our latest news and updates.</p>
            <form className="flex flex-col space-y-4">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-neutral-800 border-none px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-accent"
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
              />
              <button 
                type="submit" 
                className="bg-accent text-white px-4 py-3 transition-colors hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-neutral-900"
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} Blubloom Interiors. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <a 
              href="/privacy" 
              className="text-neutral-500 text-sm hover:text-white transition-colors mr-6"
              onMouseEnter={onMouseEnter}
              onMouseLeave={onMouseLeave}
            >
              Privacy Policy
            </a>
            <a 
              href="/terms" 
              className="text-neutral-500 text-sm hover:text-white transition-colors"
              onMouseEnter={onMouseEnter}
              onMouseLeave={onMouseLeave}
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
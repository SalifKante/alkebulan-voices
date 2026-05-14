import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useScrolled } from '../../hooks/useScrollReveal';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/research', label: 'Research Dialogues' },
  { to: '/excellence', label: 'Excellence Spotlight' },
  { to: '/stories', label: 'Stories' },
  { to: '/community', label: 'Community' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled();

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-alkebulan-cream/95 backdrop-blur-sm shadow-md border-alkebulan-gold/20'
          : 'bg-alkebulan-cream border-alkebulan-gray-light/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img
              src="/logos/logo-transparent.png"
              alt="Alkebulan Voices"
              className="h-10 lg:h-12 w-auto"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <span className="text-alkebulan-black font-heading text-lg lg:text-xl font-bold tracking-wide">
              ALKEBULAN<span className="text-alkebulan-gold"> VOICES</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav-link px-3 py-2 text-sm font-body font-medium tracking-wide ${
                    isActive
                      ? 'text-alkebulan-green active'
                      : 'text-alkebulan-black hover:text-alkebulan-green'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            {/* Search icon */}
            <button
              className="ml-3 p-2 text-alkebulan-black hover:text-alkebulan-green transition-colors"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-alkebulan-black hover:text-alkebulan-green transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile slide-out drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black/30"
          onClick={() => setMenuOpen(false)}
        />
        {/* Drawer */}
        <div
          className={`absolute top-0 right-0 w-72 h-full bg-alkebulan-cream shadow-2xl transform transition-transform duration-300 ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-6 pt-20">
            <div className="kente-border mb-6 rounded-full" />
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-body font-medium border-b border-alkebulan-gray-light/50 transition-colors ${
                    isActive
                      ? 'text-alkebulan-green'
                      : 'text-alkebulan-black hover:text-alkebulan-green hover:pl-6'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

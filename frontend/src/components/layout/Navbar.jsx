import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useScrolled } from '../../hooks/useScrollReveal';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/research', label: 'Research Dialogues' },
  { to: '/excellence', label: 'Celebrating Excellence' },
  { to: '/diaspora', label: 'Voices of the Diaspora' },
  { to: '/archive', label: 'Archive' },
  { to: '/get-involved', label: 'Get Involved' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled();

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-alkebulan-charcoal/95 backdrop-blur-sm shadow-lg'
          : 'bg-alkebulan-charcoal'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/logos/logo-transparent.png"
              alt="Alkébulan Voices"
              className="h-10 lg:h-11 w-auto"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <div className="leading-none">
              <span className="text-alkebulan-white font-heading text-base lg:text-lg font-bold tracking-wider block">
                ALKÉBULAN
              </span>
              <span className="text-alkebulan-gold text-[10px] lg:text-xs font-body font-semibold tracking-[0.2em] uppercase">
                Voices
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav-link px-2.5 py-2 text-[13px] font-body font-semibold tracking-wide uppercase ${
                    isActive
                      ? 'text-alkebulan-gold active'
                      : 'text-white/80 hover:text-alkebulan-gold'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* CTA + Search */}
          <div className="hidden xl:flex items-center gap-3">
            <Link
              to="/get-involved"
              className="px-5 py-2 bg-alkebulan-gold hover:bg-amber-600 text-white text-sm font-bold font-body rounded tracking-wide uppercase transition-colors"
            >
              Join the Movement
            </Link>
            <button className="p-2 text-white/80 hover:text-alkebulan-gold transition-colors" aria-label="Search">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="xl:hidden p-2.5 text-white hover:text-alkebulan-gold transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`xl:hidden fixed inset-0 z-40 transition-opacity duration-300 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/60" onClick={() => setMenuOpen(false)} />
        <div className={`absolute top-0 right-0 w-[85vw] max-w-80 h-full bg-alkebulan-charcoal shadow-2xl flex flex-col transform transition-transform duration-300 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          {/* Header — fixed, holds the close button */}
          <div className="shrink-0 flex items-center justify-between h-16 px-6">
            <span className="font-heading text-white text-base font-bold tracking-wider">ALKÉBULAN</span>
            <button
              onClick={() => setMenuOpen(false)}
              className="p-2.5 -mr-2.5 text-white hover:text-alkebulan-gold transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Scrollable nav links */}
          <div className="flex-1 overflow-y-auto px-6">
            <div className="kente-border mb-4 rounded-full" />
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-4 px-4 text-base font-body font-semibold tracking-wide border-b border-white/10 transition-colors ${
                    isActive ? 'text-alkebulan-gold' : 'text-white hover:text-alkebulan-gold hover:pl-6'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* CTA pinned to the bottom, outside the scroll area */}
          <div className="shrink-0 p-6 border-t border-white/10">
            <Link
              to="/get-involved"
              onClick={() => setMenuOpen(false)}
              className="block px-5 py-4 bg-alkebulan-gold hover:bg-amber-600 text-white text-base font-bold font-body rounded text-center tracking-wide transition-colors"
            >
              Join the Movement
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

import { useState, useMemo } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from '../components/common/SectionHeader';
import ProfileCard from '../components/common/ProfileCard';
import FilterBar from '../components/common/FilterBar';
import { excellenceProfiles, excellenceDomains } from '../data/placeholder';

export default function ExcellenceSpotlight() {
  const revealRef = useScrollReveal();
  const [activeFilter, setActiveFilter] = useState('All Domains');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    return excellenceProfiles.filter((p) => {
      const matchesDomain = activeFilter === 'All Domains' || p.domain === activeFilter;
      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.discipline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.country.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesDomain && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const domainIcons = {
    Sports: '🏅',
    Business: '💼',
    Agriculture: '🌱',
    'Arts & Culture': '🎨',
  };

  return (
    <div ref={revealRef}>
      {/* Hero */}
      <section className="bg-alkebulan-charcoal py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-1/3 w-72 h-72 rounded-full bg-alkebulan-gold blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Excellence <span className="text-alkebulan-gold">Spotlight</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Celebrating individuals who embody extraordinary achievement in sports, business, agriculture, and the arts.
          </p>
        </div>
      </section>
      <div className="kente-border" />

      {/* Domain icons */}
      <section className="py-10 bg-white border-b border-alkebulan-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 reveal">
            {Object.entries(domainIcons).map(([domain, icon]) => (
              <button
                key={domain}
                onClick={() => setActiveFilter(activeFilter === domain ? 'All Domains' : domain)}
                className={`p-4 rounded-xl text-center transition-all ${
                  activeFilter === domain
                    ? 'bg-alkebulan-gold/10 border-2 border-alkebulan-gold'
                    : 'bg-alkebulan-cream border-2 border-transparent hover:border-alkebulan-gold/30'
                }`}
              >
                <span className="text-3xl block mb-2">{icon}</span>
                <span className="text-sm font-semibold text-alkebulan-black">{domain}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Profiles */}
      <section className="py-16 lg:py-24 bg-alkebulan-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search */}
          <div className="max-w-lg mx-auto mb-8 reveal">
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-alkebulan-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by name, discipline, or country..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-alkebulan-gray-light bg-white text-alkebulan-black placeholder-alkebulan-gray focus:outline-none focus:ring-2 focus:ring-alkebulan-gold/30 focus:border-alkebulan-gold transition-colors font-body"
              />
            </div>
          </div>

          {/* Filter bar */}
          <div className="flex justify-center reveal">
            <FilterBar
              filters={excellenceDomains}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 reveal">
              <p className="text-alkebulan-gray text-lg">No profiles found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 reveal">
              {filtered.map((p) => (
                <ProfileCard
                  key={p.id}
                  name={p.name}
                  initials={p.initials}
                  subtitle={`${p.domain} — ${p.discipline}`}
                  country={p.country}
                  bio={p.bio}
                  achievements={p.achievements}
                  accentColor={p.domain === 'Sports' ? 'red' : p.domain === 'Business' ? 'green' : 'gold'}
                />
              ))}
            </div>
          )}

          <div className="text-center mt-10 reveal">
            <p className="text-sm text-alkebulan-gray">
              Showing {filtered.length} of {excellenceProfiles.length} profiles
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

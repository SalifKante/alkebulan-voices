import { useState, useMemo } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from '../components/common/SectionHeader';
import ProfileCard from '../components/common/ProfileCard';
import FilterBar from '../components/common/FilterBar';
import { researchers, researchFields } from '../data/placeholder';

export default function ResearchDialogues() {
  const revealRef = useScrollReveal();
  const [activeFilter, setActiveFilter] = useState('All Fields');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResearchers = useMemo(() => {
    return researchers.filter((r) => {
      const matchesFilter = activeFilter === 'All Fields' || r.field === activeFilter;
      const matchesSearch =
        !searchQuery ||
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.field.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div ref={revealRef}>
      {/* Hero */}
      <section className="bg-alkebulan-charcoal py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-10 left-1/4 w-72 h-72 rounded-full bg-alkebulan-green blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Research <span className="text-alkebulan-green">Dialogues</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Explore the work of African researchers and academicians shaping knowledge across disciplines — from literature to artificial intelligence.
          </p>
        </div>
      </section>
      <div className="kente-border" />

      {/* Filters and Search */}
      <section className="py-16 lg:py-24 bg-alkebulan-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search bar */}
          <div className="max-w-lg mx-auto mb-8 reveal">
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-alkebulan-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by name, field, country, or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-alkebulan-gray-light bg-white text-alkebulan-black placeholder-alkebulan-gray focus:outline-none focus:ring-2 focus:ring-alkebulan-green/30 focus:border-alkebulan-green transition-colors font-body"
              />
            </div>
          </div>

          {/* Filter bar */}
          <div className="flex justify-center reveal">
            <FilterBar
              filters={researchFields}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />
          </div>

          {/* Results */}
          <div className="mt-8">
            {filteredResearchers.length === 0 ? (
              <div className="text-center py-16 reveal">
                <p className="text-alkebulan-gray text-lg">No researchers found matching your criteria.</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
                {filteredResearchers.map((r) => (
                  <ProfileCard
                    key={r.id}
                    name={r.name}
                    initials={r.initials}
                    subtitle={r.field}
                    country={`${r.institution}, ${r.country}`}
                    bio={r.bio}
                    tags={r.tags}
                    stats={[
                      { label: 'Publications', value: r.publications },
                      { label: 'Dialogues', value: r.dialogues },
                    ]}
                    accentColor="green"
                  />
                ))}
              </div>
            )}
          </div>

          <div className="text-center mt-10 reveal">
            <p className="text-sm text-alkebulan-gray">
              Showing {filteredResearchers.length} of {researchers.length} researchers
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

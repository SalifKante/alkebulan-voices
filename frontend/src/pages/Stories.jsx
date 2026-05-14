import { useState, useMemo } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from '../components/common/SectionHeader';
import StoryCard from '../components/common/StoryCard';
import FilterBar from '../components/common/FilterBar';
import { stories, storyCategories } from '../data/placeholder';

export default function Stories() {
  const revealRef = useScrollReveal();
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return stories;
    return stories.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const featured = filtered.find((s) => s.featured);
  const rest = filtered.filter((s) => s !== featured);

  return (
    <div ref={revealRef}>
      {/* Hero */}
      <section className="bg-alkebulan-charcoal py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-10 right-1/4 w-72 h-72 rounded-full bg-alkebulan-red blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Stories & <span className="text-alkebulan-gold">Narratives</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Articles, community narratives, success stories, and editorial features from across the continent and diaspora.
          </p>
        </div>
      </section>
      <div className="kente-border" />

      {/* Content */}
      <section className="py-16 lg:py-24 bg-alkebulan-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="flex justify-center mb-10 reveal">
            <FilterBar
              filters={storyCategories}
              activeFilter={activeCategory}
              onFilterChange={setActiveCategory}
            />
          </div>

          {/* Featured story */}
          {featured && (
            <div className="mb-8 reveal">
              <StoryCard story={featured} featured />
            </div>
          )}

          {/* Grid */}
          {rest.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
              {rest.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 reveal">
              <p className="text-alkebulan-gray text-lg">No stories in this category yet.</p>
            </div>
          )}

          {/* Pagination placeholder */}
          <div className="flex justify-center gap-2 mt-12 reveal">
            <button className="w-10 h-10 rounded-lg bg-alkebulan-green text-white font-medium text-sm">1</button>
            <button className="w-10 h-10 rounded-lg bg-white border border-alkebulan-gray-light text-alkebulan-gray hover:border-alkebulan-green text-sm">2</button>
            <button className="w-10 h-10 rounded-lg bg-white border border-alkebulan-gray-light text-alkebulan-gray hover:border-alkebulan-green text-sm">3</button>
            <button className="w-10 h-10 rounded-lg bg-white border border-alkebulan-gray-light text-alkebulan-gray hover:border-alkebulan-green text-sm">→</button>
          </div>
        </div>
      </section>
    </div>
  );
}

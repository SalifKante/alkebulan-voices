import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Button from '../components/common/Button';
import SectionHeader from '../components/common/SectionHeader';
import ProfileCard from '../components/common/ProfileCard';
import StoryCard from '../components/common/StoryCard';
import { siteInfo, stats, researchers, excellenceProfiles, stories } from '../data/placeholder';

export default function Home() {
  const revealRef = useScrollReveal();

  const featuredResearcher = researchers[0];
  const featuredExcellence = excellenceProfiles[0];
  const latestStories = stories.slice(0, 3);

  return (
    <div ref={revealRef}>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center hero-pattern overflow-hidden">
        {/* Decorative shapes */}
        <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-alkebulan-gold/5 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-alkebulan-green/5 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-alkebulan-gold-light border border-alkebulan-gold/20 mb-6">
                <span className="w-2 h-2 rounded-full bg-alkebulan-gold animate-pulse" />
                <span className="text-sm font-medium text-alkebulan-gold">Now Live — Explore African Excellence</span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-alkebulan-black leading-tight">
                Amplifying{' '}
                <span className="text-alkebulan-green">African</span>{' '}
                <span className="relative inline-block">
                  Voices
                  <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" fill="none">
                    <path d="M1 5.5C40 2 80 2 100 4C120 6 160 6 199 3" stroke="#C38002" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>

              <p className="mt-6 text-lg lg:text-xl text-alkebulan-gray leading-relaxed max-w-xl">
                {siteInfo.mission}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button to="/research" variant="secondary" size="lg">
                  Explore Research
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Button>
                <Button to="/excellence" variant="outline" size="lg">
                  Meet Changemakers
                </Button>
              </div>
            </div>

            {/* Hero illustration placeholder */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-alkebulan-green/10 via-alkebulan-gold/10 to-alkebulan-red/5 border border-alkebulan-gray-light flex items-center justify-center">
                  <div className="text-center p-8">
                    <svg className="w-24 h-24 mx-auto text-alkebulan-green/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-alkebulan-gray text-sm font-medium">Hero illustration placeholder</p>
                    <p className="text-alkebulan-gray/60 text-xs mt-1">African continent / community image</p>
                  </div>
                </div>
                {/* Floating accent */}
                <div className="absolute -top-4 -right-4 w-20 h-20 rounded-xl bg-alkebulan-gold/10 border border-alkebulan-gold/20 flex items-center justify-center">
                  <span className="text-3xl">🌍</span>
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-xl bg-alkebulan-green/10 border border-alkebulan-green/20 flex items-center justify-center">
                  <span className="text-2xl">📚</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kente border divider */}
      <div className="kente-border" />

      {/* Stats Section */}
      <section className="bg-alkebulan-charcoal py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center reveal">
                <div className="text-3xl lg:text-4xl font-heading font-bold text-alkebulan-gold">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-gray-400 font-body">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Researcher */}
      <section className="py-16 lg:py-24 bg-alkebulan-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <SectionHeader
              title="Featured Researcher"
              subtitle="Discover the brilliant minds shaping African scholarship and global discourse."
            />
          </div>
          <div className="max-w-md mx-auto reveal">
            <ProfileCard
              name={featuredResearcher.name}
              initials={featuredResearcher.initials}
              subtitle={featuredResearcher.field}
              country={`${featuredResearcher.institution}, ${featuredResearcher.country}`}
              bio={featuredResearcher.bio}
              tags={featuredResearcher.tags}
              stats={[
                { label: 'Publications', value: featuredResearcher.publications },
                { label: 'Dialogues', value: featuredResearcher.dialogues },
              ]}
              accentColor="green"
            />
          </div>
          <div className="text-center mt-8 reveal">
            <Button to="/research" variant="ghost">
              View All Researchers →
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Excellence */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <SectionHeader
              title="Excellence Spotlight"
              subtitle="Celebrating extraordinary achievement across sports, business, agriculture, and the arts."
            />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
            {excellenceProfiles.slice(0, 3).map((profile) => (
              <ProfileCard
                key={profile.id}
                name={profile.name}
                initials={profile.initials}
                subtitle={`${profile.domain} — ${profile.discipline}`}
                country={profile.country}
                bio={profile.bio}
                achievements={profile.achievements}
                accentColor={profile.domain === 'Sports' ? 'red' : profile.domain === 'Business' ? 'green' : 'gold'}
              />
            ))}
          </div>
          <div className="text-center mt-8 reveal">
            <Button to="/excellence" variant="ghost">
              See All Spotlights →
            </Button>
          </div>
        </div>
      </section>

      {/* Latest Stories */}
      <section className="py-16 lg:py-24 bg-alkebulan-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <SectionHeader
              title="Latest Stories"
              subtitle="Articles, narratives, and features from across the continent and diaspora."
            />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
            {latestStories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
          <div className="text-center mt-8 reveal">
            <Button to="/stories" variant="ghost">
              Read More Stories →
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-alkebulan-charcoal relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-alkebulan-gold blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-alkebulan-green blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 reveal">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Join the Conversation
          </h2>
          <p className="text-lg text-gray-300 mb-8 leading-relaxed">
            Whether you're a researcher, professional, storyteller, or simply passionate about Africa's future — there's a place for you here.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/community" variant="gold" size="lg">
              Join Community
            </Button>
            <Button to="/contact" variant="outline" size="lg" className="!border-white !text-white hover:!bg-white hover:!text-alkebulan-black">
              Get in Touch
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

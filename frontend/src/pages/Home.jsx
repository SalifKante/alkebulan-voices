import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { siteInfo, featuredVoices, pillars, stats, latestConversations, inspirationalQuote } from '../data/placeholder';

/* ── Icon components for pillars & stats ── */
function PillarIcon({ type }) {
  const icons = {
    research: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />,
    star: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />,
    globe: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />,
    archive: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />,
  };
  return (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">{icons[type]}</svg>
  );
}

function StatIcon({ type }) {
  const icons = {
    conversations: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />,
    countries: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />,
    views: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />,
    members: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />,
  };
  return (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">{icons[type]}</svg>
  );
}

export default function Home() {
  const revealRef = useScrollReveal();

  return (
    <div ref={revealRef}>
      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[85vh] lg:min-h-[90vh] bg-alkebulan-charcoal overflow-hidden flex items-end lg:items-center">
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-alkebulan-charcoal via-alkebulan-charcoal/95 to-alkebulan-charcoal/40 z-10" />
        {/* Placeholder background image area */}
        <div className="absolute inset-0 bg-gradient-to-br from-alkebulan-charcoal via-stone-900 to-amber-950/30" />
        {/* Portrait placeholder (right side) */}
        <div className="hidden xl:block absolute right-0 top-0 bottom-0 w-[45%]">
          <div className="absolute inset-0 bg-gradient-to-br from-stone-800/80 via-stone-700/50 to-amber-900/30 flex items-center justify-center">
            <div className="text-center text-white/20">
              <svg className="w-24 h-24 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
              <p className="text-xs tracking-wide uppercase">Featured portrait</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 relative z-20 w-full">
          <div className="max-w-2xl">
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1]">
              AFRICAN STORIES.
              <br />
              <span className="text-alkebulan-gold">GLOBAL IMPACT.</span>
            </h1>
            <p className="mt-5 text-base lg:text-lg text-gray-300 leading-relaxed max-w-lg">
              {siteInfo.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/research"
                className="inline-flex items-center gap-2 px-6 py-3 bg-alkebulan-gold hover:bg-amber-600 text-white text-sm font-bold font-body rounded uppercase tracking-wide transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" /></svg>
                Watch Conversations
              </Link>
              <Link
                to="/excellence"
                className="inline-flex items-center px-6 py-3 border border-white/50 text-white text-sm font-bold font-body rounded uppercase tracking-wide hover:bg-white/10 transition-colors"
              >
                Explore Excellence
              </Link>
              <Link
                to="/get-involved"
                className="inline-flex items-center px-6 py-3 border border-white/50 text-white text-sm font-bold font-body rounded uppercase tracking-wide hover:bg-white/10 transition-colors"
              >
                Join the Movement
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FEATURED VOICES ═══ */}
      <section className="py-14 lg:py-20 bg-alkebulan-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header with decorative lines */}
          <div className="flex items-center justify-between mb-10 reveal">
            <div className="flex-1" />
            <div className="flex items-center gap-4">
              <div className="hidden sm:block w-12 h-px bg-alkebulan-gold" />
              <h2 className="font-heading text-xl lg:text-2xl font-bold text-alkebulan-black uppercase tracking-wider">
                Featured Voices
              </h2>
              <div className="hidden sm:block w-12 h-px bg-alkebulan-gold" />
            </div>
            <div className="flex-1 flex justify-end">
              <Link to="/research" className="text-sm font-body font-semibold text-alkebulan-black hover:text-alkebulan-gold transition-colors uppercase tracking-wide">
                View All →
              </Link>
            </div>
          </div>

          {/* Voices row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 lg:gap-8 reveal">
            {featuredVoices.map((voice) => (
              <div key={voice.id} className="text-center group cursor-pointer">
                {/* Circular portrait placeholder */}
                <div className="relative w-32 h-32 lg:w-36 lg:h-36 mx-auto mb-3 rounded-2xl overflow-hidden bg-gradient-to-br from-stone-600 to-stone-800 shadow-lg">
                  <div className="absolute inset-0 flex items-center justify-center text-white/30 font-heading text-3xl font-bold">
                    {voice.initials}
                  </div>
                  {/* Play button overlay */}
                  <div className="absolute bottom-2 left-2 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center group-hover:bg-alkebulan-gold transition-colors">
                    <svg className="w-3.5 h-3.5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                    </svg>
                  </div>
                </div>
                <h3 className="font-heading text-sm font-bold text-alkebulan-black leading-tight">{voice.name}</h3>
                <p className="text-xs text-alkebulan-gray mt-1">{voice.tags.join(' | ')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ OUR PILLARS ═══ */}
      <section className="py-14 lg:py-20 bg-alkebulan-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4 mb-10 reveal">
            <div className="hidden sm:block w-12 h-px bg-alkebulan-gold" />
            <h2 className="font-heading text-xl lg:text-2xl font-bold text-alkebulan-black uppercase tracking-wider">
              Our Pillars
            </h2>
            <div className="hidden sm:block w-12 h-px bg-alkebulan-gold" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 reveal">
            {pillars.map((pillar) => (
              <Link
                key={pillar.id}
                to={pillar.link}
                className="group relative rounded-xl overflow-hidden bg-gradient-to-br from-stone-700 to-stone-900 min-h-[220px] sm:min-h-[280px] flex flex-col justify-end card-hover"
              >
                {/* Background image placeholder */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
                {/* Icon badge */}
                <div className="absolute top-4 left-4 w-10 h-10 rounded-lg bg-alkebulan-gold/90 flex items-center justify-center text-white">
                  <PillarIcon type={pillar.icon} />
                </div>
                {/* Content */}
                <div className="relative p-5 pt-0">
                  <h3 className="font-heading text-base font-bold text-white uppercase tracking-wide mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-3">{pillar.description}</p>
                  <span className="text-xs font-bold text-alkebulan-gold uppercase tracking-wider group-hover:underline">
                    {pillar.cta} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STATS + VISION ═══ */}
      <section className="bg-alkebulan-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-0 reveal">
            {/* Stats - left */}
            <div className="py-14 lg:py-20 lg:pr-12">
              <h2 className="font-heading text-lg lg:text-xl font-bold text-alkebulan-black uppercase tracking-wider mb-10">
                Alkébulan Voices in Numbers
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-alkebulan-gray-light text-alkebulan-charcoal mb-3">
                      <StatIcon type={stat.icon} />
                    </div>
                    <div className="text-2xl lg:text-3xl font-heading font-bold text-alkebulan-black">{stat.value}</div>
                    <div className="text-xs text-alkebulan-gray mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Vision - right (dark gold background) */}
            <div className="relative bg-alkebulan-charcoal rounded-xl overflow-hidden flex flex-col justify-center p-8 lg:p-12 min-h-[320px]">
              {/* Decorative portrait placeholder */}
              <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-stone-700/50 to-transparent hidden md:block" />
              <div className="relative z-10">
                <h3 className="font-heading text-xl lg:text-2xl font-bold text-alkebulan-gold uppercase tracking-wider mb-4">
                  Our Vision
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm lg:text-base max-w-sm mb-6">
                  {siteInfo.mission}
                </p>
                <Link
                  to="/about"
                  className="inline-block px-5 py-2.5 border border-white/40 text-white text-xs font-bold font-body rounded uppercase tracking-wider hover:bg-white/10 transition-colors"
                >
                  Learn More About Our Mission
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ LATEST CONVERSATIONS + VOICE OF INSPIRATION ═══ */}
      <section className="py-14 lg:py-20 bg-alkebulan-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 reveal">
            {/* Latest Conversations - left */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-heading text-lg lg:text-xl font-bold text-alkebulan-black uppercase tracking-wider">
                  Latest Conversations
                </h2>
                <Link to="/research" className="text-sm font-body font-semibold text-alkebulan-black hover:text-alkebulan-gold transition-colors uppercase tracking-wide">
                  View All →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {latestConversations.map((conv) => (
                  <div key={conv.id} className="group cursor-pointer">
                    {/* Video thumbnail placeholder */}
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gradient-to-br from-stone-700 to-stone-900 mb-2">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-alkebulan-gold/80 transition-colors">
                          <svg className="w-4 h-4 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                          </svg>
                        </div>
                      </div>
                      {/* Duration badge */}
                      <span className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/70 text-white text-[10px] font-mono rounded">
                        {conv.duration}
                      </span>
                    </div>
                    <h4 className="font-heading text-xs sm:text-sm font-bold text-alkebulan-black leading-tight">{conv.title}</h4>
                    <p className="text-xs sm:text-sm text-alkebulan-gray mt-0.5">{conv.speaker}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Voice of Inspiration - right */}
            <div className="relative flex flex-col justify-center">
              <div className="bg-white rounded-xl p-8 lg:p-10 shadow-sm border border-alkebulan-gray-light relative overflow-hidden">
                {/* Decorative portrait placeholder on right */}
                <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-stone-200 to-transparent hidden md:block" />
                <div className="relative z-10 max-w-full md:max-w-[65%]">
                  <h3 className="font-heading text-lg font-bold text-alkebulan-black uppercase tracking-wider mb-6">
                    Voice of Inspiration
                  </h3>
                  <div className="text-alkebulan-gold text-5xl font-heading leading-none mb-3">"</div>
                  <blockquote className="font-heading text-lg lg:text-xl text-alkebulan-black italic leading-relaxed -mt-4">
                    {inspirationalQuote.text}
                  </blockquote>
                  <p className="mt-4 text-sm text-alkebulan-gold font-medium italic">
                    — {inspirationalQuote.attribution}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ═══ */}
      <section className="bg-alkebulan-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 reveal">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582" />
                </svg>
              </div>
              <div>
                <h3 className="font-heading text-lg lg:text-xl font-bold text-white uppercase tracking-wide">
                  Be Part of the Movement
                </h3>
                <p className="text-sm text-white/80">Your voice. Our stories. Africa's future.</p>
              </div>
            </div>
            <Link
              to="/get-involved"
              className="px-6 py-3 border-2 border-white text-white text-sm font-bold font-body rounded uppercase tracking-wider hover:bg-white hover:text-alkebulan-gold transition-colors shrink-0"
            >
              Get Involved Today →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

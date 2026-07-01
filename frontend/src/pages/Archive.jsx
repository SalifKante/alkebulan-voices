import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from '../components/common/SectionHeader';
import EventCard from '../components/common/EventCard';
import Button from '../components/common/Button';
import { communityEvents } from '../data/placeholder';

export default function Archive() {
  const revealRef = useScrollReveal();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div ref={revealRef}>
      {/* Hero */}
      <section className="bg-alkebulan-charcoal py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-1/3 w-72 h-72 rounded-full bg-alkebulan-green blur-3xl" />
          <div className="absolute bottom-10 right-1/4 w-56 h-56 rounded-full bg-alkebulan-gold blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Archive & <span className="text-alkebulan-gold">Library</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Preserving knowledge, conversations, and resources for future generations — a living library for the African continent and its global diaspora.
          </p>
        </div>
      </section>
      <div className="kente-border" />

      {/* Upcoming Events */}
      <section className="py-16 lg:py-24 bg-alkebulan-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <SectionHeader
              title="Upcoming Events"
              subtitle="Join us at conferences, meetups, and competitions across the globe."
            />
          </div>
          <div className="grid md:grid-cols-2 gap-5 reveal">
            {communityEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Community Directory Placeholder */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <SectionHeader
              title="Community Directory"
              subtitle="Connect with African professionals, researchers, and creatives worldwide."
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
            {['Researchers & Academics', 'Business Leaders', 'Artists & Creatives', 'Tech Professionals', 'Community Organizers', 'Students & Mentees'].map(
              (group) => (
                <div
                  key={group}
                  className="card-hover p-6 rounded-xl bg-alkebulan-cream border border-alkebulan-gray-light text-center"
                >
                  <div className="w-14 h-14 mx-auto rounded-full bg-alkebulan-green/10 flex items-center justify-center mb-4">
                    <svg className="w-7 h-7 text-alkebulan-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-base text-alkebulan-black">{group}</h3>
                  <p className="text-sm text-alkebulan-gray mt-2">Coming soon</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 lg:py-24 bg-alkebulan-charcoal relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/2 w-96 h-96 -translate-x-1/2 rounded-full bg-alkebulan-gold blur-3xl" />
        </div>
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 reveal">
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white mb-4">
            Stay Connected
          </h2>
          <div className="h-1 w-16 rounded-full bg-alkebulan-gold mx-auto mb-4" />
          <p className="text-gray-300 mb-8">
            Subscribe to our newsletter for the latest stories, events, and spotlights delivered to your inbox.
          </p>

          {subscribed ? (
            <div className="p-4 rounded-xl bg-alkebulan-green/20 border border-alkebulan-green/30">
              <p className="text-alkebulan-green-light font-medium">
                ✓ Thank you for subscribing! We'll be in touch.
              </p>
            </div>
          ) : (
            <div className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-alkebulan-gold/50 font-body"
              />
              <Button variant="gold" onClick={handleSubscribe}>
                Subscribe
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Collaboration CTA */}
      <section className="py-16 lg:py-20 bg-alkebulan-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center reveal">
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-alkebulan-black mb-4">
            Collaborate With Us
          </h2>
          <div className="h-1 w-16 rounded-full bg-alkebulan-gold mx-auto mb-6" />
          <p className="text-alkebulan-gray text-lg mb-8 max-w-2xl mx-auto">
            Are you an organization, institution, or individual looking to partner with Alkébulan Voices? We'd love to hear from you.
          </p>
          <Button to="/get-involved" variant="secondary" size="lg">
            Get in Touch
          </Button>
        </div>
      </section>
    </div>
  );
}

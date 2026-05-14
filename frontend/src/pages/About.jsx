import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from '../components/common/SectionHeader';
import { siteInfo, teamMembers, roadmapItems } from '../data/placeholder';

export default function About() {
  const revealRef = useScrollReveal();

  return (
    <div ref={revealRef}>
      {/* Hero */}
      <section className="bg-alkebulan-charcoal py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-1/4 w-72 h-72 rounded-full bg-alkebulan-gold blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            About <span className="text-alkebulan-gold">Alkebulan</span> Voices
          </h1>
          <p className="text-lg lg:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            {siteInfo.mission}
          </p>
        </div>
      </section>
      <div className="kente-border" />

      {/* What is Alkebulan */}
      <section className="py-16 lg:py-24 bg-alkebulan-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="reveal">
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-alkebulan-black mb-4">
                The Name <span className="text-alkebulan-green">"Alkebulan"</span>
              </h2>
              <div className="h-1 w-16 rounded-full bg-alkebulan-gold mb-6" />
              <p className="text-alkebulan-gray leading-relaxed text-lg">
                {siteInfo.aboutAlkebulan}
              </p>
            </div>
            <div className="reveal">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-alkebulan-gold/15 via-alkebulan-green/10 to-alkebulan-red/5 border border-alkebulan-gray-light flex items-center justify-center">
                <div className="text-center p-8">
                  <span className="text-6xl block mb-3">🌍</span>
                  <p className="text-alkebulan-gray text-sm">Map or illustration placeholder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center reveal">
          <SectionHeader title="Our Vision" />
          <p className="text-lg lg:text-xl text-alkebulan-gray leading-relaxed">
            {siteInfo.vision}
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24 bg-alkebulan-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <SectionHeader
              title="The Team"
              subtitle="Meet the people behind Alkebulan Voices."
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div key={member.id} className="card-hover bg-white rounded-xl p-6 text-center shadow-sm border border-alkebulan-gray-light reveal">
                <div className="w-20 h-20 mx-auto rounded-full bg-alkebulan-green flex items-center justify-center text-white font-heading font-bold text-2xl mb-4">
                  {member.initials}
                </div>
                <h3 className="font-heading font-bold text-lg text-alkebulan-black">{member.name}</h3>
                <p className="text-sm text-alkebulan-gold font-medium mt-1">{member.role}</p>
                <p className="text-sm text-alkebulan-gray mt-3 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <SectionHeader
              title="Project Roadmap"
              subtitle="Our journey to build the most trusted platform for African voices."
            />
          </div>
          <div className="space-y-6 reveal">
            {roadmapItems.map((item, i) => (
              <div
                key={item.phase}
                className={`flex gap-4 items-start p-6 rounded-xl border ${
                  item.status === 'current'
                    ? 'bg-alkebulan-green/5 border-alkebulan-green/30'
                    : 'bg-white border-alkebulan-gray-light'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-heading font-bold text-sm ${
                  item.status === 'current'
                    ? 'bg-alkebulan-green text-white'
                    : item.status === 'upcoming'
                    ? 'bg-alkebulan-gold/20 text-alkebulan-gold'
                    : 'bg-alkebulan-gray-light text-alkebulan-gray'
                }`}>
                  {i + 1}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-heading font-bold text-lg text-alkebulan-black">{item.title}</h3>
                    {item.status === 'current' && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-alkebulan-green text-white font-medium">Current</span>
                    )}
                  </div>
                  <p className="text-sm text-alkebulan-gray">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

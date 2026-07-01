import { Link } from 'react-router-dom';

export default function StoryCard({ story, featured = false }) {
  const categoryColors = {
    Culture: 'bg-alkebulan-gold/15 text-alkebulan-gold',
    Technology: 'bg-alkebulan-green/15 text-alkebulan-green',
    Agriculture: 'bg-emerald-100 text-emerald-700',
    Health: 'bg-alkebulan-red/10 text-alkebulan-red',
    Education: 'bg-blue-100 text-blue-700',
    Business: 'bg-purple-100 text-purple-700',
  };

  return (
    <article
      className={`card-hover bg-white rounded-xl overflow-hidden shadow-sm border border-alkebulan-gray-light ${
        featured ? 'md:col-span-2 md:grid md:grid-cols-2' : ''
      }`}
    >
      {/* Placeholder image area */}
      <div
        className={`relative ${featured ? 'h-48 md:h-full' : 'h-44'} bg-gradient-to-br from-alkebulan-green/20 via-alkebulan-gold/10 to-alkebulan-red/10`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-12 h-12 text-alkebulan-gold/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
        </div>
        <span className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[story.category] || 'bg-gray-100 text-gray-600'}`}>
          {story.category}
        </span>
      </div>

      <div className="p-5 lg:p-6 flex flex-col justify-between">
        <div>
          <h3 className={`font-heading font-bold text-alkebulan-black leading-snug mb-2 ${featured ? 'text-xl lg:text-2xl' : 'text-lg'}`}>
            <Link to="#" className="hover:text-alkebulan-green transition-colors">
              {story.title}
            </Link>
          </h3>
          <p className="text-sm text-alkebulan-gray leading-relaxed mb-4 line-clamp-2">
            {story.excerpt}
          </p>
        </div>
        <div className="flex items-center justify-between text-xs text-alkebulan-gray">
          <span className="font-medium text-xs sm:text-sm">{story.author}</span>
          <div className="flex items-center gap-3">
            <span>{new Date(story.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            <span>·</span>
            <span>{story.readTime}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

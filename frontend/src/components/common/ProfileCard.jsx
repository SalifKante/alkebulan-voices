export default function ProfileCard({
  name,
  initials,
  subtitle,
  country,
  bio,
  tags = [],
  achievements = [],
  stats,
  accentColor = 'green',
}) {
  const accents = {
    green: 'bg-alkebulan-green',
    red: 'bg-alkebulan-red',
    gold: 'bg-alkebulan-gold',
  };

  return (
    <div className="card-hover bg-white rounded-xl overflow-hidden shadow-sm border border-alkebulan-gray-light">
      {/* Color bar */}
      <div className={`h-1.5 ${accents[accentColor]}`} />

      <div className="p-6">
        {/* Avatar + Name */}
        <div className="flex items-start gap-4 mb-4">
          <div className={`w-14 h-14 rounded-full ${accents[accentColor]} flex items-center justify-center text-white font-heading font-bold text-lg shrink-0`}>
            {initials}
          </div>
          <div className="min-w-0">
            <h3 className="font-heading text-lg font-bold text-alkebulan-black truncate">{name}</h3>
            <p className="text-sm text-alkebulan-gray font-body">{subtitle}</p>
            {country && (
              <p className="text-xs sm:text-sm text-alkebulan-gold font-semibold mt-0.5">{country}</p>
            )}
          </div>
        </div>

        {/* Bio */}
        <p className="text-sm text-alkebulan-gray leading-relaxed mb-4 line-clamp-3">
          {bio}
        </p>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 rounded-full bg-alkebulan-green/10 text-alkebulan-green font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Achievements */}
        {achievements.length > 0 && (
          <div className="space-y-1.5 mb-4">
            {achievements.map((a) => (
              <div key={a} className="flex items-center gap-2 text-sm text-alkebulan-gray">
                <span className="text-alkebulan-gold">★</span>
                {a}
              </div>
            ))}
          </div>
        )}

        {/* Stats row */}
        {stats && (
          <div className="flex gap-4 pt-4 border-t border-alkebulan-gray-light">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-lg font-bold text-alkebulan-green">{s.value}</div>
                <div className="text-xs text-alkebulan-gray">{s.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

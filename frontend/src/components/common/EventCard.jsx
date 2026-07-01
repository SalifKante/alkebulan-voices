export default function EventCard({ event }) {
  const typeColors = {
    Conference: 'bg-alkebulan-green',
    Networking: 'bg-alkebulan-gold',
    Competition: 'bg-alkebulan-red',
    Festival: 'bg-purple-600',
  };

  const dateObj = new Date(event.date);

  return (
    <div className="card-hover bg-white rounded-xl overflow-hidden shadow-sm border border-alkebulan-gray-light flex">
      {/* Date block */}
      <div className="w-20 shrink-0 bg-alkebulan-green/5 flex flex-col items-center justify-center p-3 border-r border-alkebulan-gray-light">
        <span className="text-2xl font-heading font-bold text-alkebulan-green">
          {dateObj.getDate()}
        </span>
        <span className="text-xs font-medium text-alkebulan-gray uppercase">
          {dateObj.toLocaleDateString('en-GB', { month: 'short' })}
        </span>
      </div>

      <div className="p-4 flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h4 className="font-heading font-bold text-base text-alkebulan-black truncate">
            {event.title}
          </h4>
          <span className={`text-xs px-2 py-0.5 rounded-full text-white shrink-0 ${typeColors[event.type] || 'bg-gray-500'}`}>
            {event.type}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-alkebulan-gold font-medium mb-1.5">{event.location}</p>
        <p className="text-sm text-alkebulan-gray line-clamp-2">{event.description}</p>
      </div>
    </div>
  );
}

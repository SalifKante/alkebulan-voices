export default function FilterBar({ filters, activeFilter, onFilterChange }) {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
            activeFilter === filter
              ? 'bg-alkebulan-green text-white shadow-md'
              : 'bg-white text-alkebulan-gray border border-alkebulan-gray-light hover:border-alkebulan-green hover:text-alkebulan-green'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

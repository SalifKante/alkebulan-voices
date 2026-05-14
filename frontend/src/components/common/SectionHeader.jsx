export default function SectionHeader({ title, subtitle, centered = true, light = false }) {
  return (
    <div className={`mb-10 lg:mb-14 ${centered ? 'text-center' : ''}`}>
      <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold ${light ? 'text-white' : 'text-alkebulan-black'}`}>
        {title}
      </h2>
      <div className={`mt-3 h-1 w-16 rounded-full bg-alkebulan-gold ${centered ? 'mx-auto' : ''}`} />
      {subtitle && (
        <p className={`mt-4 max-w-2xl text-base lg:text-lg leading-relaxed ${centered ? 'mx-auto' : ''} ${light ? 'text-gray-300' : 'text-alkebulan-gray'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

/**
 * SectionHeading Component
 * Reusable section header with title, subtitle, and decorative accent
 *
 * @param {object} props
 * @param {string} props.title - Main heading text
 * @param {string} props.subtitle - Optional subtitle text
 * @param {boolean} props.light - Use light (white) color scheme for dark backgrounds
 * @param {string} props.className - Additional CSS classes
 */
const SectionHeading = ({ title, subtitle, light = false, className = '' }) => {
  return (
    <div className={`text-center mb-10 lg:mb-14 ${className}`}>
      <h2
        className={`font-heading text-3xl md:text-4xl lg:text-5xl font-bold ${
          light ? 'text-white' : 'text-gray-900'
        }`}
      >
        {title}
      </h2>
      {/* Decorative accent line */}
      <div className="flex items-center justify-center gap-2 mt-4 mb-4">
        <span className="w-8 h-0.5 bg-terracotta rounded-full" />
        <span className="w-2 h-2 bg-teal rounded-full" />
        <span className="w-8 h-0.5 bg-terracotta rounded-full" />
      </div>
      {subtitle && (
        <p
          className={`max-w-2xl mx-auto text-sm md:text-base leading-relaxed ${
            light ? 'text-gray-300' : 'text-gray-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;

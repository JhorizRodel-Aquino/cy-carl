import Reveal from './Reveal.jsx';

// Section heading: small typewriter eyebrow + large serif title with a marker
// underline, plus an optional handwritten subtitle.
export default function SectionTitle({ eyebrow, title, subtitle, className = '' }) {
  return (
    <Reveal className={`text-center ${className}`}>
      {eyebrow && (
        <p className="font-type text-xs sm:text-sm uppercase tracking-[0.3em] text-olive-muted mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-title text-4xl sm:text-5xl font-semibold text-burgundy">
        <span className="marker-underline px-1">{title}</span>
      </h2>
      {subtitle && (
        <p className="font-hand text-2xl text-sepia mt-3">{subtitle}</p>
      )}
    </Reveal>
  );
}

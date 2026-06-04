// A piece of kraft paper with torn top/bottom edges, lifted off the page.
export default function TornCard({ children, className = '', tilt = 0 }) {
  return (
    <div
      className={`paper torn-edge px-6 py-8 ${className}`}
      style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}
    >
      {children}
    </div>
  );
}

import Envelope from '../components/Envelope.jsx';
import Countdown from '../components/Countdown.jsx';
import { useRsvp } from '../components/RsvpContext.jsx';
import { couple, event } from '../data/wedding.js';

export default function Hero() {
  const { open } = useRsvp();

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-16 text-center overflow-hidden"
    >
      <p className="font-type text-xs sm:text-sm uppercase tracking-[0.35em] text-olive-muted mb-2">
        Together with their families
      </p>

      <Envelope>
        <p className="font-type text-[10px] uppercase tracking-[0.3em] text-olive-muted">
          You're invited
        </p>
        <h1 className="font-script text-4xl sm:text-5xl text-burgundy leading-tight my-1">
          {couple.groom.short} <span className="text-olive">&amp;</span> {couple.bride.short}
        </h1>
        <div className="my-2 mx-auto w-16 border-t border-sepia/40" />
        <p className="font-title text-lg sm:text-xl text-ink">{event.dateLabel}</p>
        <p className="font-body text-sm text-ink/70">
          {event.startTime} · {event.ceremony.location}
        </p>
      </Envelope>

      <div className="mt-16 sm:mt-20">
        <p className="font-hand text-2xl text-sepia mb-3">counting down to forever…</p>
        <Countdown date={event.date} />
      </div>

      <button
        onClick={open}
        className="mt-10 group relative font-type text-sm uppercase tracking-[0.25em] bg-burgundy text-cream px-8 py-3 rounded-sm shadow-lift hover:bg-burgundy-dark transition-colors"
      >
        RSVP Now
        <span className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-olive ring-2 ring-cream" />
      </button>

      <p className="mt-4 font-body text-sm text-ink/60">
        Kindly respond on or before {event.rsvpDeadline}
      </p>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-type text-[10px] uppercase tracking-widest text-ink/40">
        scroll for details ↓
      </div>
    </section>
  );
}

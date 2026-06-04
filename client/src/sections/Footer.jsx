import Reveal from '../components/Reveal.jsx';
import { useRsvp } from '../components/RsvpContext.jsx';
import { couple, event } from '../data/wedding.js';

export default function Footer() {
  const { open } = useRsvp();

  return (
    <footer className="relative bg-burgundy text-cream pt-16 pb-10 px-4 text-center overflow-hidden">
      <Reveal>
        <p className="font-type text-xs uppercase tracking-[0.35em] text-cream/70">
          We can't wait to celebrate with you
        </p>
        <h2 className="font-script text-5xl sm:text-6xl mt-3">
          {couple.groom.short} <span className="text-olive-light">&amp;</span> {couple.bride.short}
        </h2>
        <p className="font-title text-xl mt-2">{event.dateLabel}</p>
        <p className="font-body text-cream/80">
          {event.ceremony.name} &amp; {event.reception.name}, Tagaytay
        </p>

        <button
          onClick={open}
          className="mt-8 font-type text-sm uppercase tracking-[0.25em] bg-cream text-burgundy px-8 py-3 rounded-sm hover:bg-blush transition-colors"
        >
          RSVP Now
        </button>

        <p className="font-hand text-3xl text-olive-light mt-8">{couple.hashtag}</p>
      </Reveal>

      <div className="mt-10 pt-6 border-t border-cream/20 font-body text-sm text-cream/60">
        Made with love · {new Date().getFullYear()}
      </div>
    </footer>
  );
}

import SectionTitle from '../components/SectionTitle.jsx';
import Reveal from '../components/Reveal.jsx';
import TornCard from '../components/TornCard.jsx';
import { event } from '../data/wedding.js';

function VenueCard({ eyebrow, name, location, tilt }) {
  const maps = `https://www.google.com/maps/search/${encodeURIComponent(`${name} ${location}`)}`;
  return (
    <Reveal className="w-full max-w-sm">
      <TornCard tilt={tilt} className="text-center">
        <div className="mx-auto mb-3 h-10 w-10 rounded-full bg-burgundy/10 flex items-center justify-center text-burgundy text-xl">
          ⛪
        </div>
        <p className="font-type text-xs uppercase tracking-[0.3em] text-olive-muted">{eyebrow}</p>
        <h3 className="font-title text-3xl font-semibold text-burgundy mt-1">{name}</h3>
        <p className="font-body text-lg text-ink/80 mt-1">{location}</p>
        <a
          href={maps}
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-4 font-type text-xs uppercase tracking-widest text-olive-muted underline underline-offset-4 hover:text-burgundy"
        >
          View on map ↗
        </a>
      </TornCard>
    </Reveal>
  );
}

export default function Details() {
  return (
    <section id="details" className="relative py-20 sm:py-28 px-4">
      <SectionTitle
        eyebrow="Save the date"
        title="Wedding Details"
        subtitle="here's where & when"
      />

      <Reveal className="text-center mt-10">
        <div className="inline-block paper stitched rounded-md px-8 py-4 shadow-paper">
          <p className="font-script text-4xl text-burgundy">{event.dateLabel}</p>
          <p className="font-type text-sm uppercase tracking-[0.3em] text-sepia mt-1">
            Ceremony begins at {event.startTime}
          </p>
        </div>
      </Reveal>

      <div className="mt-12 flex flex-col md:flex-row items-stretch justify-center gap-8">
        <VenueCard
          eyebrow="The Ceremony"
          name={event.ceremony.name}
          location={event.ceremony.location}
          tilt={-1.5}
        />
        <VenueCard
          eyebrow="The Reception"
          name={event.reception.name}
          location={event.reception.location}
          tilt={1.5}
        />
      </div>
    </section>
  );
}

import SectionTitle from '../components/SectionTitle.jsx';
import Polaroid from '../components/Polaroid.jsx';
import Reveal from '../components/Reveal.jsx';
import { couple } from '../data/wedding.js';

function Person({ person, label, tilt }) {
  return (
    <Reveal className="flex flex-col items-center max-w-sm" rotate={tilt}>
      <Polaroid
        src={person.photo}
        alt={person.name}
        label={label}
        caption={person.short}
        tilt={tilt}
        imgClassName="h-72 w-64"
      />
      <h3 className="font-script text-4xl text-burgundy mt-5">{person.name}</h3>
      <p className="font-type text-xs uppercase tracking-[0.3em] text-olive-muted mt-1">
        {label}
      </p>
      <p className="font-body text-ink/80 mt-3 px-2">{person.intro}</p>
    </Reveal>
  );
}

export default function Couple() {
  return (
    <section id="couple" className="relative py-20 sm:py-28 px-4">
      <SectionTitle
        eyebrow="The lucky two"
        title="Meet the Couple"
        subtitle="two hearts, one story"
      />
      <div className="mt-14 flex flex-col md:flex-row items-start justify-center gap-12 md:gap-20">
        <Person person={couple.bride} label="The Bride" tilt={-4} />
        <Reveal className="hidden md:flex items-center self-center" delay={0.2}>
          <span className="font-script text-6xl text-olive">&amp;</span>
        </Reveal>
        <Person person={couple.groom} label="The Groom" tilt={4} />
      </div>
    </section>
  );
}

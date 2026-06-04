import SectionTitle from '../components/SectionTitle.jsx';
import Reveal from '../components/Reveal.jsx';
import { timeline } from '../data/wedding.js';

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-20 sm:py-28 px-4 bg-olive/5">
      <SectionTitle
        eyebrow="The day's flow"
        title="Order of Events"
        subtitle="moment by moment"
      />

      <div className="relative mt-14 mx-auto max-w-2xl">
        {/* the stitched vertical line */}
        <div className="absolute left-[27px] sm:left-1/2 top-2 bottom-2 w-0.5 border-l-2 border-dashed border-sepia/40 sm:-translate-x-1/2" />

        <ul className="space-y-8">
          {timeline.map((item, i) => (
            <Reveal
              as="li"
              key={item.label}
              x={i % 2 === 0 ? -24 : 24}
              delay={i * 0.05}
              className={`relative flex items-center gap-5 sm:gap-0 ${
                i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
              }`}
            >
              {/* node dot */}
              <span className="absolute left-[27px] sm:left-1/2 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-burgundy ring-4 ring-cream" />

              <div className={`flex-1 ${i % 2 === 0 ? 'sm:text-right sm:pr-10' : 'sm:text-left sm:pl-10'} pl-12 sm:pl-0`}>
                <div className="inline-block paper rounded-md shadow-paper px-5 py-3" style={{ transform: `rotate(${i % 2 === 0 ? -1 : 1}deg)` }}>
                  <p className="font-type text-xl text-burgundy">{item.time}</p>
                  <p className="font-hand text-2xl text-ink/80 leading-tight">{item.label}</p>
                </div>
              </div>
              <div className="hidden sm:block flex-1" />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

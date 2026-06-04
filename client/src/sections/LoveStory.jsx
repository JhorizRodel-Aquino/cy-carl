import SectionTitle from '../components/SectionTitle.jsx';
import Reveal from '../components/Reveal.jsx';
import { story, couple } from '../data/wedding.js';

export default function LoveStory() {
  return (
    <section id="story" className="relative py-20 sm:py-28 px-4 bg-burgundy/5">
      <SectionTitle
        eyebrow="Our chapters"
        title="Our Love Story"
        subtitle="once upon a time…"
      />

      <div className="mt-14 mx-auto max-w-3xl">
        {story.map((ch, i) => (
          <Reveal
            key={ch.title}
            x={i % 2 === 0 ? -30 : 30}
            className={`relative mb-8 last:mb-0 ${i % 2 === 0 ? 'md:pr-16' : 'md:pl-16 md:ml-auto'} md:max-w-[80%]`}
          >
            <article
              className="paper rounded-md shadow-paper px-7 py-6"
              style={{ transform: `rotate(${i % 2 === 0 ? -1 : 1}deg)` }}
            >
              <span className="font-script text-5xl text-olive/70 leading-none">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="font-title text-2xl font-semibold text-burgundy -mt-2">
                {ch.title}
              </h3>
              <p className="font-body text-lg text-ink/85 mt-2 leading-relaxed">{ch.text}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="text-center mt-12">
        <p className="font-hand text-3xl text-sepia">{couple.hashtag}</p>
      </Reveal>
    </section>
  );
}

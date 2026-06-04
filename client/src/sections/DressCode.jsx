import SectionTitle from '../components/SectionTitle.jsx';
import Reveal from '../components/Reveal.jsx';
import PaperDoll from '../components/PaperDoll.jsx';
import { dressCode } from '../data/wedding.js';

export default function DressCode() {
  return (
    <section id="dresscode" className="relative py-20 sm:py-28 px-4">
      <SectionTitle
        eyebrow="What to wear"
        title="Dress Code"
        subtitle="dress your paper doll!"
      />
      <p className="text-center font-body text-ink/70 mt-4 max-w-xl mx-auto">
        We'd love a coordinated, garden-pressed palette. Tap a color swatch under each doll to
        preview the shade and see its name.
      </p>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-14 gap-x-8 max-w-5xl mx-auto place-items-center">
        {dressCode.map((role, i) => (
          <Reveal key={role.role} delay={i * 0.05} className="w-full flex justify-center">
            <div className="paper rounded-md shadow-paper px-5 py-7 w-full max-w-xs flex justify-center">
              <PaperDoll {...role} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

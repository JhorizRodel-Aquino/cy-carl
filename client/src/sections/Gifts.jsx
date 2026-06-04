import SectionTitle from '../components/SectionTitle.jsx';
import Reveal from '../components/Reveal.jsx';
import Tape from '../components/Tape.jsx';
import ScrapbookImage from '../components/ScrapbookImage.jsx';
import { banks } from '../data/wedding.js';

export default function Gifts() {
  return (
    <section id="gifts" className="relative py-20 sm:py-28 px-4">
      <SectionTitle eyebrow="With love" title="Gifts" subtitle="your presence is the present" />

      <Reveal className="mx-auto max-w-2xl text-center mt-8">
        <p className="font-body text-lg text-ink/80 leading-relaxed">
          Your presence at our wedding is the greatest gift we could ask for. Should you wish to
          bless us further, a monetary contribution would be deeply appreciated as we begin this
          new chapter together.
        </p>
      </Reveal>

      <div className="mt-12 flex flex-col sm:flex-row items-stretch justify-center gap-8">
        {banks.map((b, i) => (
          <Reveal key={b.label} delay={i * 0.08} className="w-full max-w-xs mx-auto sm:mx-0">
            <div
              className="relative paper rounded-md shadow-lift px-6 py-7 text-center h-full"
              style={{ transform: `rotate(${i % 2 === 0 ? -1.5 : 1.5}deg)` }}
            >
              <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={i % 2 === 0 ? -6 : 6} color="burgundy" />
              <p className="font-type text-xs uppercase tracking-[0.3em] text-olive-muted mb-3">
                {b.label}
              </p>
              <div className="mx-auto w-44 h-44 bg-white p-2 stitched rounded-sm">
                <ScrapbookImage
                  src={b.qr}
                  alt={`${b.label} QR code`}
                  label="QR code"
                  className="h-full w-full"
                />
              </div>
              <p className="font-title text-lg text-ink mt-4">{b.accountName}</p>
              <p className="font-type text-sm text-sepia tracking-wider">{b.accountNumber}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="text-center mt-10">
        <p className="font-hand text-2xl text-sepia">thank you, from the bottom of our hearts 🤍</p>
      </Reveal>
    </section>
  );
}

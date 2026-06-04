import SectionTitle from '../components/SectionTitle.jsx';
import Reveal from '../components/Reveal.jsx';
import { entourage, couple } from '../data/wedding.js';

function GroupTitle({ children }) {
  return (
    <Reveal className="text-center mt-14 mb-6">
      <h3 className="font-title text-2xl sm:text-3xl font-semibold text-burgundy inline-block marker-underline px-2">
        {children}
      </h3>
    </Reveal>
  );
}

// A small "pinned" name card.
function NameCard({ role, name, tilt = 0 }) {
  return (
    <div
      className="relative paper rounded-md shadow-paper px-4 py-3 text-center"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <span className="absolute left-1/2 -top-1.5 h-3 w-3 -translate-x-1/2 rounded-full bg-burgundy ring-2 ring-cream" />
      {role && (
        <p className="font-type text-[10px] uppercase tracking-widest text-olive-muted">{role}</p>
      )}
      <p className="font-title text-lg text-ink leading-tight">{name}</p>
    </div>
  );
}

function NameList({ title, names }) {
  return (
    <div>
      <p className="font-type text-xs uppercase tracking-[0.25em] text-olive-muted text-center mb-3">
        {title}
      </p>
      <ul className="space-y-1.5 text-center">
        {names.map((n) => (
          <li key={n} className="font-body text-lg text-ink/85">
            {n}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Entourage() {
  const { parents } = entourage;

  return (
    <section id="entourage" className="relative py-20 sm:py-28 px-4 bg-burgundy/5">
      <SectionTitle
        eyebrow="With us at the altar"
        title="The Entourage"
        subtitle="our favorite people"
      />

      {/* Couple */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
        <Reveal x={-24}>
          <NameCard role="The Groom" name={couple.groom.name} tilt={-1.5} />
        </Reveal>
        <Reveal x={24}>
          <NameCard role="The Bride" name={couple.bride.name} tilt={1.5} />
        </Reveal>
      </div>

      {/* Parents */}
      <GroupTitle>Parents</GroupTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
        {[parents.groom, parents.bride].map((p, i) => (
          <Reveal key={p.label} x={i === 0 ? -24 : 24}>
            <div className="paper rounded-md shadow-paper px-6 py-5 text-center">
              <p className="font-type text-xs uppercase tracking-[0.25em] text-olive-muted mb-2">
                {p.label}
              </p>
              <p className="font-title text-xl text-ink">{p.mother}</p>
              <p className="font-title text-xl text-ink">{p.father}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Maid of Honor / Best Man */}
      <GroupTitle>Maid of Honor &amp; Best Man</GroupTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
        {entourage.principalParticipants.map((p, i) => (
          <Reveal key={p.role} x={i === 0 ? -24 : 24}>
            <NameCard role={p.role} name={p.name} tilt={i === 0 ? -1.5 : 1.5} />
          </Reveal>
        ))}
      </div>

      {/* Principal Sponsors */}
      <GroupTitle>Principal Sponsors</GroupTitle>
      <Reveal className="max-w-3xl mx-auto">
        <div className="paper rounded-md shadow-paper px-6 py-6">
          <div className="grid grid-cols-2 gap-x-8 text-center font-type text-xs uppercase tracking-widest text-olive-muted pb-3 mb-3 border-b border-dashed border-sepia/40">
            <span>Ninang</span>
            <span>Ninong</span>
          </div>
          <ul className="space-y-2">
            {entourage.principalSponsors.map(([a, b], i) => (
              <li key={i} className="grid grid-cols-2 gap-x-8 text-center font-body text-lg text-ink/85">
                <span>{a}</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Secondary Sponsors */}
      <GroupTitle>Secondary Sponsors</GroupTitle>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
        {entourage.secondarySponsors.map((s, i) => (
          <Reveal key={s.role} delay={i * 0.05}>
            <div className="paper rounded-md shadow-paper px-5 py-4 text-center h-full">
              <p className="font-type text-xs uppercase tracking-[0.25em] text-olive-muted mb-2">
                {s.role}
              </p>
              {s.names.map((n) => (
                <p key={n} className="font-body text-lg text-ink/85">
                  {n}
                </p>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      {/* Bridesmaids & Groomsmen */}
      <GroupTitle>Bridesmaids &amp; Groomsmen</GroupTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
        <Reveal x={-24}>
          <div className="paper rounded-md shadow-paper px-6 py-5 h-full">
            <NameList title="Bridesmaids" names={entourage.bridesmaids} />
          </div>
        </Reveal>
        <Reveal x={24}>
          <div className="paper rounded-md shadow-paper px-6 py-5 h-full">
            <NameList title="Groomsmen" names={entourage.groomsmen} />
          </div>
        </Reveal>
      </div>

      {/* Bearers */}
      <GroupTitle>Flower Girls &amp; Bearers</GroupTitle>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {entourage.bearers.map((b, i) => (
          <Reveal key={b.role} delay={i * 0.05}>
            <div className="paper rounded-md shadow-paper px-4 py-4 text-center h-full">
              <p className="font-type text-[11px] uppercase tracking-widest text-olive-muted mb-2">
                {b.role}
              </p>
              {b.names.map((n) => (
                <p key={n} className="font-body text-ink/85 leading-tight">
                  {n}
                </p>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

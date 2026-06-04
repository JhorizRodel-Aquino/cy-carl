import { useEffect, useState } from 'react';

function diff(target) {
  const ms = Math.max(0, target - Date.now());
  return {
    done: ms === 0,
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

// Live countdown to the wedding date, styled as typewriter "ticket" tiles.
export default function Countdown({ date }) {
  const target = new Date(date).getTime();
  const [t, setT] = useState(() => diff(target));

  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (t.done) {
    return (
      <p className="font-hand text-3xl text-burgundy">Today is the day — we're married! 🤍</p>
    );
  }

  const units = [
    { value: t.days, label: 'Days' },
    { value: t.hours, label: 'Hours' },
    { value: t.minutes, label: 'Minutes' },
    { value: t.seconds, label: 'Seconds' },
  ];

  return (
    <div className="flex items-stretch justify-center gap-2 sm:gap-3">
      {units.map((u) => (
        <div
          key={u.label}
          className="bg-cream/95 stitched rounded-sm px-3 py-2 sm:px-4 sm:py-3 min-w-[64px] sm:min-w-[80px] shadow-paper"
        >
          <div className="font-type text-2xl sm:text-4xl text-burgundy tabular-nums leading-none">
            {String(u.value).padStart(2, '0')}
          </div>
          <div className="font-type text-[9px] sm:text-[11px] uppercase tracking-widest text-sepia mt-1">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}

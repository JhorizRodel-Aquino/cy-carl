import { useState } from 'react';

// An <img> that gracefully degrades to a labeled paper placeholder when the
// real file isn't present yet. The couple just drops the real file (same name)
// into /public/images and it appears — no code change required.
export default function ScrapbookImage({ src, alt, label, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-sand to-taupe/70 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="text-center px-3">
          <span className="block font-hand text-xl text-burgundy-dark/80 leading-tight">
            {label || 'photo'}
          </span>
          <span className="block font-type text-[10px] uppercase tracking-widest text-ink/50 mt-1">
            add photo
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

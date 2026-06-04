import { motion, useReducedMotion } from 'framer-motion';
import Tape from './Tape.jsx';
import ScrapbookImage from './ScrapbookImage.jsx';

// A polaroid photo: white frame, slight tilt, handwritten caption, hover wobble.
export default function Polaroid({
  src,
  alt,
  caption,
  label,
  tilt = -3,
  tape = true,
  className = '',
  imgClassName = 'h-56 w-full',
}) {
  const reduce = useReducedMotion();
  return (
    <motion.figure
      className={`relative inline-block bg-white p-3 pb-5 shadow-lift ${className}`}
      style={{ rotate: `${tilt}deg` }}
      whileHover={reduce ? undefined : { rotate: 0, scale: 1.03, y: -6 }}
      transition={{ type: 'spring', stiffness: 200, damping: 16 }}
    >
      {tape && <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={tilt > 0 ? -6 : 6} />}
      <ScrapbookImage src={src} alt={alt} label={label} className={imgClassName} />
      {caption && (
        <figcaption className="font-hand text-2xl text-ink/80 text-center pt-2">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}

import { motion, useReducedMotion } from 'framer-motion';

// Scroll-into-view reveal. Becomes an instant, motionless render when the user
// prefers reduced motion, so content is never gated behind animation.
export default function Reveal({
  children,
  className = '',
  y = 28,
  x = 0,
  rotate = 0,
  delay = 0,
  once = true,
  as = 'div',
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y, x, rotate }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
      viewport={{ once, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

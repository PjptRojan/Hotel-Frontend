import { motion } from 'framer-motion';

/**
 * AnimatedSection Component
 * Reusable scroll-reveal animation wrapper using framer-motion
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - Content to animate
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.direction - Animation direction: 'up' | 'down' | 'left' | 'right'
 * @param {number} props.delay - Animation delay in seconds
 */
const AnimatedSection = ({
  children,
  className = '',
  direction = 'up',
  delay = 0,
}) => {
  // Set initial position based on direction
  const directionMap = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
  };

  const initial = {
    opacity: 0,
    ...directionMap[direction],
  };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;

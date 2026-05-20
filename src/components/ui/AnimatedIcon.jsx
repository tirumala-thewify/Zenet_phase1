import { motion, useReducedMotion } from 'framer-motion'

const animations = {
  float: {
    animate: { y: [0, -3, 0] },
    transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
  },
  pulse: {
    animate: { scale: [1, 1.08, 1] },
    transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
  },
  signal: {
    animate: { opacity: [0.9, 1, 0.9], scale: [1, 1.06, 1] },
    transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
  },
  ring: {
    animate: { rotate: [0, -10, 8, -6, 0] },
    transition: { duration: 1.6, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut' },
  },
  orbit: {
    animate: { rotate: [0, 360] },
    transition: { duration: 8, repeat: Infinity, ease: 'linear' },
  },
  nudge: {
    animate: { x: [0, 2, 0] },
    transition: { duration: 1.4, repeat: Infinity, ease: 'easeInOut' },
  },
  spark: {
    animate: { scale: [1, 1.12, 0.98, 1], opacity: [1, 1, 0.92, 1] },
    transition: { duration: 1.7, repeat: Infinity, ease: 'easeInOut' },
  },
  hover: {
    animate: { y: [0, -2, 0], rotate: [0, -4, 0] },
    transition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
  },
}

function AnimatedIcon({
  icon: Icon,
  variant = 'float',
  className = '',
  wrapperClassName = '',
  title,
}) {
  const reduceMotion = useReducedMotion()
  const animation = animations[variant] ?? animations.float

  return (
    <motion.span
      aria-hidden={title ? undefined : true}
      className={`inline-flex shrink-0 items-center justify-center ${wrapperClassName}`.trim()}
      {...(reduceMotion ? {} : animation)}
      title={title}
    >
      <Icon className={className} />
    </motion.span>
  )
}

export default AnimatedIcon

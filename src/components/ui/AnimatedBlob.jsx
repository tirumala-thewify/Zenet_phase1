import { motion } from 'framer-motion'

function AnimatedBlob({ className = '', innerClassName = '', duration = 9, delay = 0 }) {
  return (
    <motion.div
      animate={{
        borderRadius: [
          '44% 56% 50% 50% / 46% 44% 56% 54%',
          '52% 48% 57% 43% / 41% 54% 46% 59%',
          '39% 61% 45% 55% / 57% 39% 61% 43%',
          '58% 42% 51% 49% / 47% 60% 40% 53%',
          '44% 56% 50% 50% / 46% 44% 56% 54%',
        ],
        rotate: [0, 2.5, -2, 1.5, 0],
        y: [0, -12, 8, -6, 0],
        x: [0, 8, -6, 4, 0],
        scaleX: [1, 1.04, 0.97, 1.05, 1],
        scaleY: [1, 0.96, 1.05, 0.98, 1],
      }}
      className={className}
      transition={{ duration, delay, ease: [0.37, 0, 0.22, 1], repeat: Infinity }}
    >
      <div className={innerClassName} />
    </motion.div>
  )
}

export default AnimatedBlob

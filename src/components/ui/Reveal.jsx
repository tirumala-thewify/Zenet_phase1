import { motion } from 'framer-motion'

function Reveal({ children, delay = 0, className = '' }) {
  const fadeUp = {
    hidden: { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.36, delay, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.14 }}
      variants={fadeUp}
    >
      {children}
    </motion.div>
  )
}

export default Reveal

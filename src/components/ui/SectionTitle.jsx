import { motion } from 'framer-motion'

function SectionTitle({ eyebrow, title, description, align = 'center', inverse = false }) {
  const alignment =
    align === 'left' ? 'mx-0 max-w-2xl text-left' : 'mx-auto max-w-3xl text-center'

  return (
    <motion.div
      className={`${alignment} mb-6 sm:mb-8`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
    >
      <span
        className={`mb-3 inline-flex rounded-full border px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] shadow-sm backdrop-blur ${
          inverse
            ? 'border-white/15 bg-white/10 text-white'
            : 'border-slate-200/80 bg-white/85 text-slate-950 shadow-[0_16px_36px_-28px_rgba(15,23,42,0.24)]'
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`text-[clamp(1.65rem,2.8vw,2.45rem)] font-semibold leading-tight tracking-tight ${
          inverse ? 'text-white' : 'text-slate-950'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-3 text-[clamp(0.92rem,1vw,1rem)] leading-6 sm:leading-7 ${inverse ? 'text-white' : 'text-slate-950'}`}>
          {description}
        </p>
      )}
    </motion.div>
  )
}

export default SectionTitle

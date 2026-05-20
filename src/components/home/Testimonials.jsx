import { motion } from 'framer-motion'
import { FaQuoteLeft, FaStar } from 'react-icons/fa6'
import AnimatedIcon from '../ui/AnimatedIcon'
import SectionTitle from '../ui/SectionTitle'

const testimonials = [
  {
    name: 'Ananya Reddy',
    role: 'Remote Product Designer',
    quote: 'Zennet finally gave us the stable speeds we were missing. Video calls, uploads, and streaming all feel effortless now.',
  },
  {
    name: 'Rahul Verma',
    role: 'Gaming Enthusiast',
    quote: 'Low latency was the big win for me. The connection feels consistent even during evening peak hours.',
  },
  {
    name: 'Aarav Tech Park',
    role: 'Coworking Operations Lead',
    quote: 'Their business team handled our office setup smoothly, and support has been responsive whenever we need them.',
  },
]

function Testimonials() {
  return (
    <section className="brand-soft-bg home-screen-section relative isolate overflow-hidden z-0">
      <div className="container-shell">
        <SectionTitle
          eyebrow="Testimonials"
          title="Trusted by families, remote teams, and businesses that depend on reliable internet."
          description="A premium network is only as good as the experience people actually feel every day."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              className="light-card p-6"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="flex items-center justify-between">
                <AnimatedIcon icon={FaQuoteLeft} variant="float" className="text-2xl text-slate-950" />
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <AnimatedIcon key={`${item.name}-${starIndex}`} icon={FaStar} variant="pulse" />
                  ))}
                </div>
              </div>
              <p className="mt-5 text-base leading-7 text-slate-950">{item.quote}</p>
              <div className="mt-6">
                <p className="text-lg font-semibold text-slate-950">{item.name}</p>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-950">{item.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials

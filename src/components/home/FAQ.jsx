import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaMinus, FaPlus } from 'react-icons/fa6'
import { faqItems } from '../../data/faq'
import AnimatedIcon from '../ui/AnimatedIcon'
import SectionTitle from '../ui/SectionTitle'

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="brand-dark-bg home-screen-section relative isolate overflow-hidden z-0 text-white">
      <div className="container-shell">
        <SectionTitle
          eyebrow="FAQ"
          title="Common questions about installation, plans, upgrades, and support."
          description="Everything customers usually want to know before switching to a better broadband experience."
          inverse
        />

        <div className="mx-auto max-w-4xl space-y-3">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index

            return (
              <motion.div
                key={item.question}
                className="overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/10 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/16 hover:bg-white/14 hover:shadow-[0_28px_80px_-42px_rgba(15,23,42,0.34)]"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <button
                  aria-controls={`faq-panel-${index}`}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition duration-300 hover:bg-white/5 sm:px-6"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  type="button"
                >
                  <span className="text-base font-medium text-white transition duration-300 group-hover:text-white sm:text-lg">{item.question}</span>
                  <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/16 bg-white/10 text-white transition duration-300 group-hover:scale-110 group-hover:border-white/24 group-hover:bg-white/15 group-hover:text-white">
                    {isOpen ? (
                      <AnimatedIcon icon={FaMinus} variant="pulse" className="text-sm" />
                    ) : (
                      <AnimatedIcon icon={FaPlus} variant="pulse" className="text-sm" />
                    )}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  id={`faq-panel-${index}`}
                  role="region"
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-white/10 px-5 pb-4 pt-3 text-sm leading-6 text-white sm:px-6 sm:pb-5 sm:text-base sm:leading-7">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FAQ

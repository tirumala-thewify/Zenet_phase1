import { motion } from 'framer-motion'
import { FaGaugeHigh, FaWifi } from 'react-icons/fa6'
import AnimatedIcon from '../ui/AnimatedIcon'
import Reveal from '../ui/Reveal'

const speedStops = [20, 40, 50, 75, 100, 150]

function SpeedVisualizer() {
  return (
    <Reveal delay={0.1}>
      <div className="glass-panel relative overflow-hidden rounded-[2rem] p-5 sm:p-6">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-950 shadow-[0_16px_36px_-28px_rgba(15,23,42,0.24)]">
              <AnimatedIcon icon={FaGaugeHigh} variant="pulse" />
              Speed Meter
            </span>
            <h3 className="mt-4 text-[clamp(1.5rem,2vw,2.1rem)] font-semibold text-slate-950">
              Broadband speeds mapped from 20 Mbps to 150 Mbps.
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-950 sm:text-base sm:leading-7">
              This visual gives customers and decision makers a fast read on the full Superjet range, from basic daily use to top-tier home performance.
            </p>
          </div>

          <div className="rounded-[1.75rem] bg-[linear-gradient(135deg,#344a94_0%,#4964d4_48%,#ea6b8b_100%)] p-4 text-white shadow-[0_28px_80px_-44px_rgba(73,100,212,0.34)] sm:p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white">Network scale</p>
                <p className="mt-2 text-2xl font-semibold sm:text-3xl">150 Mbps</p>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-200/45 bg-[linear-gradient(145deg,rgba(236,253,245,0.24),rgba(209,250,229,0.18))] text-2xl text-emerald-100 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1),0_14px_30px_-18px_rgba(16,185,129,0.26)] backdrop-blur-sm">
                <AnimatedIcon icon={FaWifi} variant="signal" className="text-emerald-50" />
              </div>
            </div>

            <div className="mt-6">
              <div className="relative h-4 rounded-full bg-slate-950/18">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#7dd3fc_0%,#38bdf8_18%,#22d3ee_36%,#2dd4bf_54%,#34d399_72%,#84cc16_88%,#facc15_100%)] shadow-[0_0_30px_rgba(56,189,248,0.24)]"
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                />
                {speedStops.map((speed, index) => (
                  <motion.div
                    key={speed}
                    className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/28 bg-[#10314a]/92 shadow-lg"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.3, delay: 0.25 + index * 0.09 }}
                    style={{ left: `${(speed / 150) * 100}%` }}
                  >
                    <div className="absolute inset-1 rounded-full bg-white/90" />
                  </motion.div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap justify-between gap-x-4 gap-y-2 text-xs font-semibold uppercase tracking-[0.16em] text-white sm:text-sm">
                {speedStops.map((speed) => (
                  <span key={speed}>{speed} Mbps</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default SpeedVisualizer

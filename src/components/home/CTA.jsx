import { motion } from 'framer-motion'
import ctaBackground from '../../assets/images/hero/cta-speed-upgrade.png'
import Button from '../ui/Button'
import AnimatedBlob from '../ui/AnimatedBlob'

function CTA() {
  return (
    <section className="home-screen-section relative isolate overflow-hidden z-0">
      <div className="container-shell">
        <motion.div
          className="relative isolate overflow-hidden rounded-[2.1rem] bg-slate-950 px-5 py-7 text-white shadow-[0_30px_100px_-40px_rgba(66,88,199,0.34)] sm:px-7 sm:py-8 lg:px-10 lg:py-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <AnimatedBlob
            className="pointer-events-none absolute left-[-4%] top-[-18%] h-44 w-44 opacity-40 blur-sm"
            innerClassName="h-full w-full bg-white/12"
            duration={10}
          />
          <AnimatedBlob
            className="pointer-events-none absolute bottom-[-18%] right-[6%] h-52 w-52 opacity-35 blur-sm"
            innerClassName="h-full w-full bg-white/10"
            duration={11}
            delay={0.8}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${ctaBackground})`,
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover',
            }}
          />
          <div className="absolute inset-y-0 left-0 w-[74%] bg-white/8 backdrop-blur-xl [mask-image:linear-gradient(90deg,black_0%,black_38%,rgba(0,0,0,0.74)_62%,rgba(0,0,0,0.28)_84%,transparent_100%)]" />
          <div className="absolute inset-y-0 left-0 w-[70%] bg-[linear-gradient(90deg,rgba(15,23,42,0.52)_0%,rgba(15,23,42,0.34)_30%,rgba(15,23,42,0.18)_56%,rgba(15,23,42,0.08)_76%,rgba(15,23,42,0.02)_88%,rgba(15,23,42,0)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_26%,rgba(255,255,255,0.08),transparent_18%),radial-gradient(circle_at_82%_28%,rgba(39,184,242,0.1),transparent_18%),radial-gradient(circle_at_88%_82%,rgba(244,63,94,0.1),transparent_18%)]" />
          <div className="absolute left-[8%] top-[14%] h-32 w-32 rounded-full bg-white/8 blur-3xl" />
          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.32em] text-white">Ready to switch?</p>
              <h2 className="mt-4 text-[clamp(1.9rem,3.2vw,2.7rem)] font-semibold leading-tight text-white">
                Upgrade to broadband that feels faster, cleaner, and more dependable every day.
              </h2>
              <p className="mt-3 text-base leading-6 text-white sm:leading-7">
                Tell us your location and usage needs. We’ll guide you to the right plan and help you get connected quickly.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button to="/plans" variant="light">
                View Full Plans
              </Button>
              <Button to="/contact" variant="danger">
                Request a Callback
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTA

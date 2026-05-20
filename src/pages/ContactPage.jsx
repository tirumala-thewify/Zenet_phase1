import { motion } from 'framer-motion'
import pageBackground from '../assets/images/page-banners/contact-support-banner.png'
import supportAgentImage from '../assets/images/page-banners/contact-service-hero.png'
import Contact from '../components/home/Contact'
import AnimatedBlob from '../components/ui/AnimatedBlob'

function ContactPage() {
  return (
    <>
      <section className="page-hero-section relative overflow-hidden">
        <div className="brand-dark-bg absolute inset-0 -z-10" />
        <div
          className="absolute inset-0 -z-10 opacity-50"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(20, 33, 61, 0.56) 0%, rgba(31, 58, 115, 0.4) 34%, rgba(66, 88, 199, 0.24) 100%), url(${pageBackground})`,
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
          }}
        />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_18%,rgba(225,29,72,0.16),transparent_24%),radial-gradient(circle_at_78%_24%,rgba(225,29,72,0.12),transparent_20%),radial-gradient(circle_at_60%_65%,rgba(239,68,68,0.12),transparent_24%)]" />
        <div className="container-shell">
          <motion.div
            className="relative overflow-hidden rounded-[2.2rem] border border-white/10 p-6 shadow-[0_28px_80px_-40px_rgba(2,6,23,0.72)] sm:p-8 lg:p-10"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <AnimatedBlob
              className="pointer-events-none absolute left-[-3%] top-[-12%] h-44 w-44 opacity-18 blur-sm"
              innerClassName="h-full w-full bg-white/18"
              duration={10}
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url(${supportAgentImage})`,
                backgroundPosition: 'right center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'cover',
              }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,33,61,0.76)_0%,rgba(31,58,115,0.64)_18%,rgba(61,79,196,0.42)_42%,rgba(139,92,246,0.18)_100%)]" />
            <div className="absolute inset-y-0 left-0 w-[72%] bg-[radial-gradient(circle_at_14%_28%,rgba(225,29,72,0.12),transparent_18%),radial-gradient(circle_at_32%_80%,rgba(239,68,68,0.14),transparent_22%)] backdrop-blur-[8px] [mask-image:linear-gradient(90deg,black_0%,black_54%,transparent_100%)]" />
            <AnimatedBlob
              className="pointer-events-none absolute bottom-[-18%] right-[12%] h-52 w-52 opacity-15 blur-md"
              innerClassName="h-full w-full bg-white/15"
              duration={12}
              delay={0.7}
            />
            <div className="relative min-h-[280px] sm:min-h-[340px] lg:min-h-[370px]">
              <div className="flex h-full max-w-4xl flex-col justify-center">
                <span className="inline-flex w-fit rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white backdrop-blur">
                  Contact us
                </span>
                <h1 className="mt-5 text-[clamp(2.1rem,4vw,3.85rem)] font-semibold leading-tight tracking-tight text-white">
                  Speak to our broadband team and get a plan recommendation tailored to your area.
                </h1>
                <p className="mt-5 max-w-2xl text-[clamp(1rem,1.2vw,1.1rem)] leading-7 text-white">
                  We’ll help with availability, installation planning, upgrades, business connectivity, and better WiFi coverage.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <Contact standalone />
    </>
  )
}

export default ContactPage

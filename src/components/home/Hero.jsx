import { motion } from 'framer-motion'
import { FaBolt, FaWifi } from 'react-icons/fa6'
import AnimatedIcon from '../ui/AnimatedIcon'
import Button from '../ui/Button'

function AccentCircle({ className, glow, duration = 7, delay = 0, inverted = false, scaleFrames: customScaleFrames }) {
  const scaleFrames = customScaleFrames ?? (inverted ? [1.5, 0.82, 1.18, 1.5] : [1, 1.6, 0.86, 1])
  const opacityFrames = inverted ? [1, 0.82, 0.96, 1] : [0.88, 1, 0.8, 0.88]
  const shadowFrames = inverted
    ? [
        `0 0 42px ${glow}`,
        `0 0 16px ${glow}`,
        `0 0 32px ${glow}`,
        `0 0 42px ${glow}`,
      ]
    : [
        `0 0 0px ${glow}`,
        `0 0 42px ${glow}`,
        `0 0 18px ${glow}`,
        `0 0 0px ${glow}`,
      ]

  return (
    <motion.div
      animate={{
        scale: scaleFrames,
        opacity: opacityFrames,
        boxShadow: shadowFrames,
      }}
      className={`absolute rounded-full ${className}`}
      transition={{ duration, delay, ease: 'easeInOut', repeat: Infinity }}
    />
  )
}

function Hero() {
  return (
    <section id="home" className="page-hero-section relative isolate overflow-hidden bg-[#f7f8fc] px-4 sm:px-5 lg:px-6 lg:pb-8">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#fbfcff_0%,#eef4ff_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_18%,rgba(15,23,42,0.035),transparent_20%),radial-gradient(circle_at_82%_16%,rgba(15,23,42,0.045),transparent_22%),radial-gradient(circle_at_65%_72%,rgba(15,23,42,0.035),transparent_24%)]" />

      <div className="container-shell">
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="relative mx-auto flex w-full max-w-[40rem] justify-center lg:mx-0"
            initial={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              animate={{
                opacity: [0.72, 0.92, 0.78],
                scale: [0.98, 1.03, 0.99],
              }}
              className="absolute inset-[8%] rounded-[44%_56%_50%_50%/46%_44%_56%_54%] bg-[radial-gradient(circle,rgba(244,63,94,0.14),transparent_70%)] blur-3xl"
              transition={{ duration: 7.5, ease: 'easeInOut', repeat: Infinity }}
            />
            <div className="relative aspect-square w-full max-w-[29.5rem] sm:max-w-[32.5rem] lg:max-w-[34.5rem]">
              <motion.div
                animate={{
                  borderRadius: [
                    '44% 56% 50% 50% / 46% 44% 56% 54%',
                    '47% 53% 52% 48% / 44% 49% 51% 56%',
                    '42% 58% 48% 52% / 48% 43% 57% 52%',
                    '44% 56% 50% 50% / 46% 44% 56% 54%',
                  ],
                  rotate: [0, 1.5, -1, 0],
                  y: [0, -8, 4, 0],
                }}
                className="absolute inset-0 overflow-hidden bg-[linear-gradient(145deg,#f5253d_0%,#f43f5e_72%,#de1732_100%)] shadow-[0_38px_100px_-52px_rgba(15,23,42,0.38)]"
                transition={{ duration: 9, ease: 'easeInOut', repeat: Infinity }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_20%,rgba(255,255,255,0.14),transparent_22%),radial-gradient(circle_at_74%_78%,rgba(255,255,255,0.08),transparent_20%)]" />
              </motion.div>

              <div className="relative flex h-full flex-col justify-center px-8 py-8 text-white sm:px-11 sm:py-11 lg:px-13 lg:py-13">
                <div className="mx-auto w-full max-w-[20rem] sm:max-w-[22rem] lg:max-w-[23rem]">
                <div className="inline-flex items-center gap-3 rounded-full bg-transparent text-[1rem] font-bold text-white">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-emerald-200/30 bg-[linear-gradient(145deg,rgba(16,185,129,0.28),rgba(110,231,183,0.18))] text-emerald-50 shadow-[0_16px_30px_-20px_rgba(16,185,129,0.46)]">
                    <AnimatedIcon icon={FaWifi} variant="signal" className="text-emerald-50" />
                  </span>
                  <span>Unlimited Plans & Offers</span>
                </div>

                <h1 className="mt-6 max-w-[21rem] text-[clamp(2rem,3.4vw,3.35rem)] font-light leading-[0.98] tracking-[-0.05em] text-white">
                  Get Our Fastest
                  <span className="mt-1 block font-extrabold">Unlimited Broadband</span>
                </h1>

                <div className="mt-9 rounded-[2rem] bg-white/10 px-5 py-5 backdrop-blur-sm">
                  <div className="flex items-start gap-4">
                    <div className="pt-1">
                      <div className="text-[2.2rem] leading-none text-white">↘</div>
                    </div>
                    <div className="pt-1">
                      <p className="text-[clamp(1rem,1.2vw,1.08rem)] leading-6 text-white">Price starts from</p>
                      <p className="mt-2 text-[clamp(2rem,3vw,2.6rem)] font-extrabold leading-none tracking-[-0.04em] text-white">₹300/month*</p>
                    </div>
                  </div>
                  <p className="mt-5 text-[clamp(1rem,1.06vw,1.06rem)] font-semibold leading-6 text-white">No Installation Charges*</p>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:max-w-[19rem]">
                  <Button href="#contact" variant="light" className="justify-center gap-2 border-white/20 bg-white text-slate-950 shadow-none hover:bg-slate-50">
                    <AnimatedIcon icon={FaBolt} variant="spark" />
                    Get New Connection
                  </Button>
                </div>
              </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ opacity: 1, x: 0 }}
            className="relative isolate z-10"
            initial={{ opacity: 0, x: 18 }}
            transition={{ duration: 0.44, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute left-[14%] top-[14%] h-24 w-24 rounded-full bg-rose-100/80 blur-2xl sm:h-40 sm:w-40" />
            <div className="absolute right-[8%] top-[8%] h-32 w-32 rounded-full bg-sky-100/90 blur-2xl sm:h-52 sm:w-52" />
            <div className="absolute bottom-[12%] left-[8%] h-28 w-28 rounded-[2.5rem] bg-amber-200/70 blur-xl sm:h-36 sm:w-36" />
            <AccentCircle className="left-[42%] top-[20%] h-16 w-16 bg-rose-300/90 sm:h-20 sm:w-20" glow="rgba(251,113,133,0.42)" duration={7.2} />
            <AccentCircle className="left-[48%] bottom-[8%] h-14 w-14 bg-amber-300/90 sm:h-20 sm:w-20" glow="rgba(253,224,71,0.46)" duration={8} delay={0.6} inverted />
            <AccentCircle className="right-[12%] top-[40%] h-12 w-12 bg-violet-300/90 sm:h-16 sm:w-16" glow="rgba(196,181,253,0.42)" duration={7.4} delay={0.2} inverted />
            <AccentCircle className="right-[18%] bottom-[2%] h-12 w-12 bg-rose-200/90 sm:h-16 sm:w-16" glow="rgba(253,164,175,0.38)" duration={8.4} delay={0.8} />
            <AccentCircle className="right-[6%] top-[30%] h-20 w-20 bg-sky-200/75 sm:h-28 sm:w-28" glow="rgba(125,211,252,0.34)" duration={9} delay={0.5} inverted />
            <AccentCircle className="right-[9%] bottom-[30%] h-16 w-16 bg-violet-200/80 sm:h-24 sm:w-24" glow="rgba(196,181,253,0.38)" duration={8.8} delay={0.4} />

            <AccentCircle className="left-[5%] top-[23%] h-8 w-8 bg-rose-400/95 sm:h-10 sm:w-10" glow="rgba(251,113,133,0.5)" duration={6.4} />
            <AccentCircle className="left-[28%] top-[5%] z-0 h-6 w-6 bg-sky-400/95 sm:h-8 sm:w-8" glow="rgba(96,165,250,0.48)" duration={11.5} delay={0.3} inverted scaleFrames={[1.4, 2.8, 0.9, 1.4]} />
            <AccentCircle className="left-[33%] bottom-[16%] h-10 w-10 bg-amber-300/95 sm:h-14 sm:w-14" glow="rgba(253,224,71,0.56)" duration={7.7} delay={0.7} />
            <AccentCircle className="right-[24%] top-[18%] h-7 w-7 bg-emerald-400/95 sm:h-10 sm:w-10" glow="rgba(52,211,153,0.48)" duration={6.7} delay={0.5} inverted />
            <AccentCircle className="right-[7%] top-[20%] h-8 w-8 bg-sky-300/95 sm:h-12 sm:w-12" glow="rgba(125,211,252,0.5)" duration={7.1} delay={0.9} />
            <AccentCircle className="right-[3%] top-[43%] h-7 w-7 bg-violet-400/95 sm:h-10 sm:w-10" glow="rgba(167,139,250,0.48)" duration={6.8} delay={0.2} inverted />
            <AccentCircle className="right-[11%] bottom-[18%] h-9 w-9 bg-amber-300/95 sm:h-12 sm:w-12" glow="rgba(253,224,71,0.52)" duration={7.9} delay={0.6} />
            <AccentCircle className="right-[19%] bottom-[8%] h-8 w-8 bg-rose-300/90 sm:h-10 sm:w-10" glow="rgba(253,164,175,0.46)" duration={6.6} delay={0.4} inverted />
            <AccentCircle className="left-[16%] bottom-[4%] h-12 w-12 bg-sky-300/90 sm:h-16 sm:w-16" glow="rgba(125,211,252,0.48)" duration={8.2} delay={0.3} />

            <div className="relative min-h-[24rem] overflow-hidden sm:min-h-[30rem] lg:min-h-[33rem]">
              <div className="absolute left-[10%] top-[10%] hidden h-3 w-3 rotate-45 border border-slate-400/70 sm:block" />
              <div className="absolute right-[12%] top-[9%] h-4 w-4 rotate-45 border border-slate-400/70" />
              <div className="absolute left-[18%] top-[22%] h-16 w-16 rounded-full border border-slate-300/80 bg-white/70" />
              <div className="absolute right-[18%] top-[28%] h-5 w-5 rounded-full bg-rose-400/70" />
              <div className="absolute inset-x-[10%] bottom-[8%] h-px bg-slate-300/70" />

              <motion.div
                animate={{ y: [0, -6, 0] }}
                className="absolute right-[6%] top-[12%] w-[62%] rounded-[2.2rem] border border-white/85 bg-white/90 p-5 shadow-[0_30px_80px_-34px_rgba(15,23,42,0.2)] backdrop-blur"
                transition={{ duration: 7.2, ease: 'easeInOut', repeat: Infinity }}
              >
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-300" />
                  <span className="h-3 w-3 rounded-full bg-emerald-300" />
                </div>
                <div className="mt-5 rounded-[1.8rem] bg-[linear-gradient(145deg,#0f4f72_0%,#178fc4_52%,#27b8f2_100%)] px-5 py-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/72">Welcome</p>
                  <h3 className="mt-3 text-[clamp(1.5rem,2vw,2.05rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white">
                    Hello there,
                    <span className="mt-1 block">let’s get you connected.</span>
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-6 text-white/86">
                    Fast support, simple setup, and broadband plans made to feel easy from day one.
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-11 w-11 rounded-2xl bg-rose-100" />
                  <div className="flex-1 rounded-[1.2rem] bg-slate-100 px-4 py-3">
                    <p className="text-sm font-medium text-slate-950">We’re happy to welcome you online.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                className="absolute bottom-[2%] left-[9%] w-[44%] rounded-[2.2rem] border border-slate-200/90 bg-white/92 p-5 shadow-[0_24px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur"
                transition={{ duration: 8.4, ease: 'easeInOut', repeat: Infinity }}
              >
                <div className="absolute -left-8 top-8 h-24 w-24 rounded-full bg-amber-200/75 blur-3xl" />
                <div className="flex items-center gap-3">
                  <div className="h-14 w-14 rounded-[1.5rem] bg-[linear-gradient(145deg,#f43f5e,#fb7185)]" />
                  <div>
                    <p className="text-sm font-semibold text-slate-950">Welcome aboard</p>
                    <p className="text-xs leading-5 text-slate-600">New connection setup made simple.</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="h-2 rounded-full bg-slate-200" />
                  <div className="h-2 w-[78%] rounded-full bg-slate-200" />
                  <div className="h-2 w-[58%] rounded-full bg-slate-200" />
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                className="absolute right-[2%] top-[6%] w-[26%] rounded-[1.9rem] border border-slate-200/90 bg-white/95 p-4 shadow-[0_22px_60px_-30px_rgba(15,23,42,0.18)]"
                transition={{ duration: 6.8, ease: 'easeInOut', repeat: Infinity }}
              >
                <div className="absolute -left-4 bottom-2 h-20 w-20 rounded-full bg-amber-200/70 blur-3xl" />
                <div className="mx-auto h-16 w-16 rounded-[1.6rem] bg-[linear-gradient(145deg,#1d4ed8,#60a5fa)]" />
                <p className="mt-3 text-center text-sm font-semibold text-slate-950">Friendly support</p>
                <p className="mt-1 text-center text-xs leading-5 text-slate-600">We’re here to help you start smoothly.</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero

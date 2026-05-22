import { motion } from 'framer-motion'
import { FaBolt, FaHeadset, FaShieldHalved, FaTowerBroadcast } from 'react-icons/fa6'
import networkTeamImage from '../../assets/images/about/about-network-team.jpg'
import serverRoomImage from '../../assets/images/about/about-server-room.jpg'
import AnimatedIcon from '../ui/AnimatedIcon'
import SectionTitle from '../ui/SectionTitle'

const features = [
  {
    title: 'Fiber-first infrastructure',
    description: 'A modern broadband backbone that prioritizes consistency, low congestion, and strong throughput.',
    icon: FaTowerBroadcast,
  },
  {
    title: 'Proactive support',
    description: 'Monitoring-backed customer care that helps identify issues early and resolve them faster.',
    icon: FaHeadset,
  },
  {
    title: 'Reliable uptime',
    description: 'Engineered redundancy and operational discipline to keep homes and teams online.',
    icon: FaShieldHalved,
  },
  {
    title: 'Fast activation',
    description: 'Quick surveys, cleaner installations, and a smoother onboarding journey from day one.',
    icon: FaBolt,
  },
]

function About() {
  return (
    <section id="about" className="home-screen-section relative isolate overflow-hidden z-0">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(239,68,68,0.08),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(225,29,72,0.1),transparent_24%)]" />
      <div className="container-shell">
        <div className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <SectionTitle
              eyebrow="About Zennet"
              title="We turned the Zennet plan sheet into a modern broadband experience that feels clearer and more premium."
              description="Zennet Technologies Pvt Ltd now has a website presentation that matches the trust of its Superjet home plans, with better structure, hierarchy, and responsive usability."
              align="left"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.article
                    key={feature.title}
                    className="light-card p-4.5"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-r from-rose-600 to-rose-500 text-white">
                      <AnimatedIcon
                        icon={Icon}
                        variant={
                          feature.title === 'Fiber-first infrastructure'
                            ? 'signal'
                            : feature.title === 'Proactive support'
                              ? 'pulse'
                              : feature.title === 'Reliable uptime'
                                ? 'hover'
                                : 'spark'
                        }
                      />
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-slate-950 sm:text-lg">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-950">{feature.description}</p>
                  </motion.article>
                )
              })}
            </div>
          </div>

          <motion.div
            className="relative isolate"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <div className="gradient-stroke rounded-[2rem] p-[1px]">
              <div className="glass-panel overflow-hidden rounded-[calc(2rem-1px)] p-4 sm:p-5 lg:p-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[1.75rem] bg-[linear-gradient(135deg,#19315f,#4258c7,#fb7185)] p-5 text-white">
                    <p className="text-xs uppercase tracking-[0.28em] text-white">Coverage growth</p>
                    <p className="mt-3 text-3xl font-semibold sm:text-4xl">120+</p>
                    <p className="mt-2 text-sm leading-6 text-white">Neighborhood clusters connected across expanding urban zones.</p>
                  </div>
                  <div className="rounded-[1.75rem] border border-slate-200/70 bg-gradient-to-br from-slate-50 via-white to-slate-50 p-5 shadow-[0_20px_48px_-34px_rgba(15,23,42,0.18)]">
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-950">Service promise</p>
                    <p className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">4 Hr</p>
                    <p className="mt-2 text-sm leading-6 text-slate-950">Target first-response time for priority support cases.</p>
                  </div>
                </div>

                <div className="mt-3 grid gap-3 lg:grid-cols-[1.08fr_0.92fr]">
                  <div className="zen-image-frame aspect-[16/9] rounded-[1.75rem]">
                    <img
                      alt="Professional networking infrastructure and fiber operations environment"
                      className="h-full w-full object-cover"
                      loading="lazy"
                      src={serverRoomImage}
                    />
                  </div>
                  <div className="zen-image-frame aspect-[1/1] rounded-[1.75rem]">
                    <img
                      alt="Network operations team and broadband infrastructure support"
                      className="h-full w-full object-cover"
                      loading="lazy"
                      src={networkTeamImage}
                    />
                  </div>
                </div>

                <div className="relative mt-3 overflow-hidden rounded-[1.75rem] bg-[linear-gradient(135deg,#19315f,#4258c7,#fb7185)] p-5 text-white">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,92,246,0.22),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(225,29,72,0.18),transparent_24%)]" />
                  <div className="relative">
                    <p className="text-xs uppercase tracking-[0.28em] text-white">Why customers stay</p>
                    <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">Consistent speed, cleaner installations, and support that feels human.</h3>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-white sm:text-base sm:leading-7">
                      Our team focuses on the details that usually get overlooked: router placement, WiFi coverage quality, latency, and fast resolution when something goes wrong.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About

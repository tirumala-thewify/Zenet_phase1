import { motion } from 'framer-motion'
import { FaArrowRight, FaCheck, FaWifi } from 'react-icons/fa6'
import Button from './Button'
import AnimatedIcon from './AnimatedIcon'

function PlanCard({ plan, billingPeriod = 'monthly', index = 0, disableLift = false }) {
  const pricingByPeriod = {
    monthly: {
      price: plan.pricing.monthly,
      label: 'month',
      compactLabel: 'month',
    },
    quarterly: {
      price: plan.pricing.quarterly,
      label: plan.pricing.quarterlyLabel,
      compactLabel: '3 months',
    },
    sevenMonths: {
      price: plan.pricing.sevenMonths,
      label: plan.pricing.sevenMonthsLabel,
      compactLabel: '7 months',
    },
    yearly: {
      price: plan.pricing.yearly,
      label: plan.pricing.yearlyLabel,
      compactLabel: '14 months',
    },
  }
  const activePricing = pricingByPeriod[billingPeriod] ?? pricingByPeriod.monthly
  const displayActiveLabel = disableLift ? activePricing.compactLabel : activePricing.label
  const CardWrapper = disableLift ? 'article' : motion.article

  return (
    <CardWrapper
      className={`relative w-[21.5rem] shrink-0 overflow-hidden rounded-[1.85rem] ${
        plan.highlight && !disableLift ? 'lg:-translate-y-3' : ''
      }`}
      {...(disableLift
        ? {}
        : {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.14 },
            transition: { duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] },
            whileHover: { y: -5, scale: 1.01 },
          })}
    >
      <div
        className="relative flex h-full flex-col rounded-[1.85rem] border border-white/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.58),rgba(248,250,252,0.42))] p-3.5 text-slate-950 shadow-[0_24px_65px_-38px_rgba(15,23,42,0.16)] backdrop-blur-xl"
      >
        <div className="pointer-events-none absolute inset-0 rounded-[1.85rem] bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.34),transparent_24%),radial-gradient(circle_at_left_center,rgba(148,163,184,0.08),transparent_30%)]" />
        <div className="relative flex flex-1 flex-col space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-950">{plan.name}</p>
                <h3 className="mt-1 text-[1.6rem] font-semibold leading-tight text-slate-950">{plan.speed}</h3>
              </div>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-emerald-200/70 bg-[linear-gradient(145deg,#ecfdf5,#d1fae5)] text-emerald-600 shadow-[0_18px_34px_-24px_rgba(16,185,129,0.34)]">
              <AnimatedIcon icon={FaWifi} variant="signal" className="text-base text-emerald-600" />
            </div>
          </div>

          <div className="rounded-[1.45rem] border border-white/55 bg-white/45 p-2.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.32)] backdrop-blur-md">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-950">Current price</p>
            <div className="mt-1 flex min-w-0 flex-wrap items-end gap-x-2 gap-y-1">
              <span className="shrink-0 text-[1.7rem] font-bold leading-none text-slate-950">₹{activePricing.price}</span>
              <span className="text-sm leading-5 text-slate-950">/ {displayActiveLabel}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-950">{plan.description}</p>
          </div>

          <ul className="grid flex-1 gap-1.5 pt-0.5">
            {plan.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 rounded-[1rem] border border-white/55 bg-white/40 px-3 py-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.28)] backdrop-blur-sm"
              >
                <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <AnimatedIcon icon={FaCheck} variant="pulse" className="text-[10px]" />
                </span>
                <span className="text-sm leading-5 text-slate-950">{feature}</span>
              </li>
            ))}
          </ul>
          <Button
            to={`/contact?plan=${encodeURIComponent(plan.name)}#apply-now`}
            variant="primary"
            className="mt-1 w-full gap-2 py-2"
          >
            Choose Plan
            <AnimatedIcon icon={FaArrowRight} variant="nudge" />
          </Button>
        </div>
      </div>
    </CardWrapper>
  )
}

export default PlanCard

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FaArrowLeft, FaArrowRight, FaCalendarDays, FaDownload, FaFilePdf, FaImage, FaSignal } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import planVisual from '../../assets/images/plans/home-plan-showcase.png'
import { plans } from '../../data/plans'
import AnimatedIcon from '../ui/AnimatedIcon'
import PlanCard from '../ui/PlanCard'
import Button from '../ui/Button'
import SectionTitle from '../ui/SectionTitle'
import Reveal from '../ui/Reveal'
import SpeedVisualizer from './SpeedVisualizer'

function Plans({ showVisual = true, showDetailedTable = false }) {
  const [billingPeriod, setBillingPeriod] = useState('monthly')
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [downloadMenuOpen, setDownloadMenuOpen] = useState(false)
  const plansRailRef = useRef(null)
  const downloadMenuRef = useRef(null)
  const billingOptions = [
    { key: 'monthly', label: 'Monthly', helper: 'Showing standard monthly rental pricing.' },
    { key: 'quarterly', label: '3 Months', helper: 'Showing prepaid 3-month pricing from the published Superjet poster.' },
    { key: 'sevenMonths', label: '6+1 Offer', helper: 'Showing prepaid 6+1 month offer pricing from the published Superjet poster.' },
    { key: 'yearly', label: '12+2 Offer', helper: 'Showing prepaid 12+2 month offer pricing.' },
  ]

  useEffect(() => {
    const rail = plansRailRef.current

    if (!rail) {
      return undefined
    }

    const updateScrollState = () => {
      const maxScrollLeft = rail.scrollWidth - rail.clientWidth

      setCanScrollLeft(rail.scrollLeft > 12)
      setCanScrollRight(rail.scrollLeft < maxScrollLeft - 12)
    }

    updateScrollState()
    rail.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)

    return () => {
      rail.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [])

  useEffect(() => {
    if (!downloadMenuOpen) {
      return undefined
    }

    const handlePointerDown = (event) => {
      if (!downloadMenuRef.current?.contains(event.target)) {
        setDownloadMenuOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDownloadMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [downloadMenuOpen])

  const scrollPlans = (direction) => {
    const rail = plansRailRef.current

    if (!rail) {
      return
    }

    rail.scrollBy({
      left: direction * 352,
      behavior: 'smooth',
    })
  }

  return (
    <section id="plans" className="brand-soft-bg home-screen-section relative isolate overflow-hidden z-0">
      <div className="container-shell">
        <SectionTitle
          eyebrow="Plans"
          title={showDetailedTable ? 'Complete Superjet plan information for single-user home connections.' : 'Broadband plans that match the published Superjet pricing.'}
          description={showDetailedTable ? 'Review each plan by speed, unlimited data access, monthly rental, and the 3-month, 6+1, and 12+2 prepaid offers.' : 'Choose from the published Zen Mini to Zen Superfast lineup, with card pricing aligned to the official poster plans.'}
        />

        <div className="mb-6 grid gap-4 xl:grid-cols-[1fr_auto] xl:items-center">
          <Reveal delay={0.05}>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#27b8f2] bg-[#27b8f2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white shadow-[0_18px_35px_-24px_rgba(39,184,242,0.5)]">
                <AnimatedIcon icon={FaSignal} variant="signal" />
                Superjet Pricing
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#27b8f2] bg-[#27b8f2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white shadow-[0_18px_35px_-24px_rgba(39,184,242,0.5)]">
                <AnimatedIcon icon={FaCalendarDays} variant="hover" />
                Billing Toggle
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col items-start gap-2">
              <div className="flex flex-wrap items-center gap-3">
                <div
                  aria-label="Billing period"
                  className="inline-grid w-full min-w-0 grid-cols-2 rounded-[1.75rem] border border-slate-200 bg-white/90 p-1 shadow-[0_18px_35px_-26px_rgba(15,23,42,0.3)] backdrop-blur sm:w-auto sm:min-w-[28rem] sm:grid-cols-4 sm:rounded-full"
                  role="tablist"
                >
                  {billingOptions.map((option) => {
                    const isActive = billingPeriod === option.key

                    return (
                      <button
                        key={option.key}
                        aria-pressed={isActive}
                        className={`rounded-full px-4 py-2.5 text-sm font-semibold transition sm:px-5 ${
                          isActive
                            ? 'bg-[linear-gradient(90deg,#f43f5e,#f43f5e)] text-white shadow-lg'
                            : 'bg-transparent text-slate-950 hover:bg-slate-50 hover:text-slate-950'
                        }`}
                        onClick={() => setBillingPeriod(option.key)}
                        type="button"
                      >
                        {option.label}
                      </button>
                    )
                  })}
                </div>

                {showDetailedTable && (
                  <div className="relative" ref={downloadMenuRef}>
                    <button
                      aria-expanded={downloadMenuOpen}
                      aria-haspopup="menu"
                      aria-label="Download plan files"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/92 text-slate-950 shadow-[0_18px_35px_-26px_rgba(15,23,42,0.3)] transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950"
                      onClick={() => setDownloadMenuOpen((open) => !open)}
                      type="button"
                    >
                      <AnimatedIcon icon={FaDownload} variant="float" />
                    </button>

                    {downloadMenuOpen && (
                      <div className="absolute right-0 top-14 z-30 w-60 overflow-hidden rounded-[1.35rem] border border-slate-200 bg-white shadow-[0_24px_70px_-32px_rgba(15,23,42,0.22)]">
                        <a
                          className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 text-sm font-medium text-slate-950 transition hover:bg-slate-50 hover:text-slate-950"
                          download
                          href="/downloads/zennet-superjet-pricing.pdf"
                          onClick={() => setDownloadMenuOpen(false)}
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-950">
                            <AnimatedIcon icon={FaFilePdf} variant="pulse" />
                          </span>
                          <span>Download pricing PDF</span>
                        </a>
                        <a
                          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-950 transition hover:bg-slate-50 hover:text-slate-950"
                          download
                          href="/downloads/zennet-superjet-pamphlet.jpeg"
                          onClick={() => setDownloadMenuOpen(false)}
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-950">
                            <AnimatedIcon icon={FaImage} variant="hover" />
                          </span>
                          <span>Download pamphlet</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <p className="px-2 text-sm leading-6 text-slate-950">
                {billingOptions.find((option) => option.key === billingPeriod)?.helper}
              </p>
            </div>
          </Reveal>
        </div>

        {showVisual && (
          <Reveal delay={0.12}>
            <div className="gradient-stroke mb-6 rounded-[2rem] p-[1px] lg:mb-8">
              <div className="relative isolate overflow-hidden rounded-[calc(2rem-1px)] p-4 text-white shadow-[0_26px_70px_-38px_rgba(15,23,42,0.32)] sm:p-5 lg:p-6">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url(${planVisual})`,
                    backgroundPosition: 'right center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                  }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,33,61,0.72)_0%,rgba(31,58,115,0.58)_18%,rgba(61,79,196,0.38)_40%,rgba(139,92,246,0.16)_100%)]" />
                <div className="absolute inset-y-0 left-0 w-[72%] bg-[radial-gradient(circle_at_14%_28%,rgba(225,29,72,0.12),transparent_18%),radial-gradient(circle_at_32%_80%,rgba(239,68,68,0.14),transparent_22%)] backdrop-blur-[8px] [mask-image:linear-gradient(90deg,black_0%,black_54%,transparent_100%)]" />
                <div className="relative min-h-[220px] sm:min-h-[260px] lg:min-h-[300px]">
                  <div className="flex h-full max-w-2xl flex-col justify-center">
                    <p className="text-xs uppercase tracking-[0.3em] text-white">Supporting plan visual</p>
                    <h3 className="mt-3 text-[clamp(1.6rem,2.3vw,2.5rem)] font-semibold leading-tight text-white">
                      Fiber-ready plans presented with the official Superjet plan lineup.
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-white sm:text-base sm:leading-7">
                      The cards now mirror the poster pricing so customers can compare monthly and prepaid offers without leaving the page.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        <div className="mb-6 lg:mb-8">
          <SpeedVisualizer />
        </div>

        {showDetailedTable ? (
          <motion.div
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.12 }}
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.08,
                },
              },
            }}
          >
            {plans.map((plan, index) => (
              <PlanCard billingPeriod={billingPeriod} key={plan.name} index={index} plan={plan} />
            ))}
          </motion.div>
        ) : (
            <div className="relative isolate overflow-hidden pt-4">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-[linear-gradient(90deg,rgba(251,247,255,0.98)_0%,rgba(251,247,255,0)_100%)]" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-[linear-gradient(270deg,rgba(243,251,255,0.98)_0%,rgba(243,251,255,0)_100%)]" />

            <button
              aria-label="Scroll plans left"
              className={`absolute left-1 top-1/2 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur transition ${
                canScrollLeft
                  ? 'border-white/70 bg-white/88 text-slate-950 shadow-[0_22px_45px_-24px_rgba(15,23,42,0.24)] hover:scale-[1.03] hover:border-slate-200 hover:text-slate-950'
                  : 'border-slate-200/80 bg-white/70 text-slate-950 shadow-none'
              }`}
              disabled={!canScrollLeft}
              onClick={() => scrollPlans(-1)}
              type="button"
            >
              <AnimatedIcon icon={FaArrowLeft} variant="nudge" />
            </button>

            <button
              aria-label="Scroll plans right"
              className={`absolute right-1 top-1/2 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur transition ${
                canScrollRight
                  ? 'border-white/70 bg-white/88 text-slate-950 shadow-[0_22px_45px_-24px_rgba(15,23,42,0.24)] hover:scale-[1.03] hover:border-slate-200 hover:text-slate-950'
                  : 'border-slate-200/80 bg-white/70 text-slate-950 shadow-none'
              }`}
              disabled={!canScrollRight}
              onClick={() => scrollPlans(1)}
              type="button"
            >
              <AnimatedIcon icon={FaArrowRight} variant="nudge" />
            </button>

            <div
              ref={plansRailRef}
              className="no-scrollbar overflow-x-auto px-7 pb-3 scroll-smooth sm:px-8"
            >
              <motion.div
                className="flex min-w-max items-start gap-4"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.12 }}
                variants={{
                  hidden: {},
                  show: {
                    transition: {
                      staggerChildren: 0.08,
                    },
                  },
                }}
              >
                {plans.map((plan, index) => (
                  <PlanCard billingPeriod={billingPeriod} disableLift key={plan.name} index={index} plan={plan} />
                ))}
              </motion.div>
            </div>
          </div>
        )}

        {showDetailedTable && (
          <Reveal delay={0.22}>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] border border-slate-200 bg-slate-50/90 p-4 text-slate-950 shadow-[0_20px_44px_-30px_rgba(15,23,42,0.14)]">
              <p className="max-w-3xl text-sm leading-7">
                All plans shown here are single-user home plans with unlimited data, based on the poster you shared. For installation, area availability, and activation support, contact Zennet directly.
              </p>
              <Button to="/contact" variant="primary" className="shrink-0">
                Enquire Now
              </Button>
            </div>
          </Reveal>
        )}

        {!showDetailedTable && (
          <div className="mt-6 flex justify-center">
            <Link
              className="inline-flex items-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950 shadow-[0_16px_36px_-24px_rgba(15,23,42,0.16)]"
              to="/plans"
            >
              View Complete Plan Information
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default Plans

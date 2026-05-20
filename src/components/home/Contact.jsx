import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaClock, FaEnvelope, FaLocationDot, FaPhoneVolume } from 'react-icons/fa6'
import { useLocation } from 'react-router-dom'
import supportAgentImage from '../../assets/images/contact/contact-support-desk.png'
import contactServiceHeroImage from '../../assets/images/page-banners/contact-service-hero.png'
import { contactDetails } from '../../data/contact'
import AnimatedIcon from '../ui/AnimatedIcon'
import Button from '../ui/Button'
import SectionTitle from '../ui/SectionTitle'

const contactInfo = [
  { icon: FaPhoneVolume, title: 'Mobile', value: contactDetails.phoneDisplay, href: contactDetails.phoneHref, variant: 'ring' },
  { icon: FaEnvelope, title: 'Email', value: contactDetails.email, href: contactDetails.emailHref, variant: 'hover' },
  { icon: FaLocationDot, title: 'Visit', value: contactDetails.address, href: contactDetails.mapsHref, external: true, variant: 'float' },
  { icon: FaClock, title: 'Support', value: '24/7 customer assistance', variant: 'pulse' },
]

const initialForm = {
  name: '',
  email: '',
  phone: '',
  city: '',
  message: '',
}

const initialTouched = {
  name: false,
  email: false,
  phone: false,
  city: false,
  message: false,
}

const web3formsAccessKey = 'fcca29ae-f8e8-4ff4-a7bb-8db4818ae638'

const contactStats = [
  { label: '24/7 customer service', value: 24, suffix: '/7' },
  { label: 'Happy customers', value: 100, suffix: 'k+' },
  { label: 'Network uptime', value: 100, suffix: '%' },
]

function CountUpStat({ value, label, suffix = '' }) {
  const [displayValue, setDisplayValue] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current

    if (!element || hasStarted) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [hasStarted])

  useEffect(() => {
    if (!hasStarted) {
      return undefined
    }

    const duration = 1300
    const startTime = performance.now()
    let frameId = 0

    const updateValue = (timestamp) => {
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const easedProgress = 1 - (1 - progress) ** 3
      setDisplayValue(Math.round(value * easedProgress))

      if (progress < 1) {
        frameId = window.requestAnimationFrame(updateValue)
      }
    }

    frameId = window.requestAnimationFrame(updateValue)

    return () => window.cancelAnimationFrame(frameId)
  }, [hasStarted, value])

  return (
    <motion.div
      ref={ref}
      className="relative overflow-hidden rounded-[1.45rem] border border-white/75 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(248,250,252,0.76))] p-4 shadow-[0_26px_60px_-30px_rgba(15,23,42,0.22),0_10px_24px_-18px_rgba(39,184,242,0.16)] backdrop-blur-xl transition-shadow duration-300"
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(39,184,242,0.12),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(244,63,94,0.1),transparent_28%)]" />
      <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-white/90" />
      <div className="relative">
        <span className="inline-flex rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-600 shadow-[0_10px_22px_-16px_rgba(15,23,42,0.18)]">
          Service stat
        </span>
        <p className="mt-4 text-[2rem] font-semibold leading-none tracking-[-0.05em] text-slate-950 sm:text-[2.3rem]">
          {displayValue}
          <span className="ml-1 text-[1rem] font-medium text-[#27b8f2] sm:text-[1.08rem]">{suffix}</span>
        </p>
        <p className="mt-2 max-w-[12rem] text-sm leading-6 text-slate-600">{label}</p>
      </div>
    </motion.div>
  )
}

function validateField(name, value) {
  const trimmedValue = value.trim()

  switch (name) {
    case 'name':
      if (!trimmedValue) {
        return 'Full name is required.'
      }
      if (trimmedValue.length < 3) {
        return 'Full name must be at least 3 characters.'
      }
      if (!/^[A-Za-z\s.'-]+$/.test(trimmedValue)) {
        return 'Full name can only include letters, spaces, and . \' - characters.'
      }
      return ''
    case 'phone':
      if (!trimmedValue) {
        return 'Phone number is required.'
      }
      if (!/^\d{10}$/.test(trimmedValue)) {
        return 'Phone number must be exactly 10 digits.'
      }
      if (!/^[6-9]\d{9}$/.test(trimmedValue)) {
        return 'Enter a valid Indian mobile number starting with 6, 7, 8, or 9.'
      }
      return ''
    case 'email':
      if (!trimmedValue) {
        return 'Email address is required.'
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
        return 'Enter a valid email address.'
      }
      return ''
    case 'city':
      if (!trimmedValue) {
        return 'City or area is required.'
      }
      if (trimmedValue.length < 2) {
        return 'City or area must be at least 2 characters.'
      }
      return ''
    case 'message':
      if (!trimmedValue) {
        return 'Message is required.'
      }
      if (trimmedValue.length < 15) {
        return 'Message must be at least 15 characters.'
      }
      return ''
    default:
      return ''
  }
}

function validateForm(form) {
  return {
    name: validateField('name', form.name),
    email: validateField('email', form.email),
    phone: validateField('phone', form.phone),
    city: validateField('city', form.city),
    message: validateField('message', form.message),
  }
}

function hasErrors(errors) {
  return Object.values(errors).some(Boolean)
}

function inputClasses(hasError, isTextarea = false) {
  const base = `${isTextarea ? 'min-h-30 sm:min-h-32' : ''} w-full rounded-2xl border bg-white px-4 py-2.5 text-slate-900 outline-none transition`
  return `${base} ${hasError ? 'border-slate-400 focus:border-slate-500' : 'border-slate-200 focus:border-slate-400'}`
}

function Contact({ standalone = false }) {
  const location = useLocation()
  const statusId = useId()
  const successModalTitleId = useId()
  const successModalDescriptionId = useId()
  const successCloseButtonRef = useRef(null)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState(initialForm)
  const [touched, setTouched] = useState(initialTouched)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' })
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const selectedPlan = useMemo(() => new URLSearchParams(location.search).get('plan'), [location.search])
  const effectiveMessage =
    form.message ||
    (selectedPlan
      ? `Hi, I am interested in the ${selectedPlan} broadband plan. Please share availability and installation details.`
      : '')

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false)
    setSubmitStatus({ type: '', message: '' })
    setForm(initialForm)
    setErrors(initialForm)
    setTouched(initialTouched)
  }

  useEffect(() => {
    if (!showSuccessModal) {
      return undefined
    }

    successCloseButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleCloseSuccessModal()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [showSuccessModal])

  const handleChange = ({ target }) => {
    const nextValue =
      target.name === 'phone'
        ? target.value.replace(/\D/g, '').slice(0, 10)
        : target.value

    if (submitStatus.type !== 'success') {
      setSubmitStatus({ type: '', message: '' })
    }
    setForm((current) => ({
      ...current,
      [target.name]: nextValue,
    }))

    setErrors((current) => ({
      ...current,
      [target.name]: touched[target.name] ? validateField(target.name, nextValue) : '',
    }))
  }

  const handleBlur = ({ target }) => {
    setTouched((current) => ({
      ...current,
      [target.name]: true,
    }))

    setErrors((current) => ({
      ...current,
      [target.name]: validateField(target.name, target.value),
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const formElement = event.currentTarget
    const nextErrors = validateForm({
      ...form,
      message: effectiveMessage,
    })

    setTouched({
      name: true,
      email: true,
      phone: true,
      city: true,
      message: true,
    })
    setErrors(nextErrors)

    if (hasErrors(nextErrors)) {
      setSubmitStatus({ type: '', message: '' })
      return
    }

    setIsSubmitting(true)

    try {
      const payload = new FormData(formElement)
      payload.set('name', form.name.trim())
      payload.set('email', form.email.trim())
      payload.set('phone', form.phone.trim())
      payload.set('city', form.city.trim())
      payload.set('message', effectiveMessage.trim())
      payload.set('access_key', web3formsAccessKey)
      payload.set('subject', 'New Contact Form Submission')
      payload.set('from_name', form.name.trim())

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      })
      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Submission failed.')
      }

      setSubmitStatus({ type: 'success', message: '' })
      setShowSuccessModal(true)
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Something went wrong. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <section id="contact" className="brand-soft-bg home-screen-section relative isolate overflow-hidden z-0">
        <div className="container-shell">
          <SectionTitle
            eyebrow="Contact"
            title="Let’s help you choose the right broadband plan for your home or business."
            description="Share a few details and our team will get back with plan suggestions, availability, and installation support."
          />

          <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              className="overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#19315f_0%,#4258c7_56%,#fb7185_100%)] text-white shadow-[0_24px_60px_-38px_rgba(66,88,199,0.34)]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  alt="Broadband customer support consultant helping with internet service selection"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  src={supportAgentImage}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,33,61,0.08)_0%,rgba(31,58,115,0.14)_35%,rgba(20,33,61,0.32)_100%)]" />
              </div>
              <div className="p-6 sm:p-7">
                <p className="text-xs uppercase tracking-[0.32em] text-white">Speak with our team</p>
                <h3 className="mt-4 text-[clamp(1.7rem,2.5vw,2.1rem)] font-semibold text-white">Broadband guidance without the friction.</h3>
                <p className="mt-3 max-w-xl text-white">
                  Whether you need the right Zennet home plan, better speed for your area, or help with installation, the team can guide the setup.
                </p>

                <div className="mt-6 grid gap-3">
                  {contactInfo.map((item) => {
                    const Icon = item.icon
                    return (
                      <div key={item.title} className="rounded-[1.35rem] border border-white/10 bg-white/8 p-3.5 backdrop-blur">
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-white">
                            <AnimatedIcon icon={Icon} variant={item.variant} />
                          </div>
                          <div>
                            <p className="text-sm uppercase tracking-[0.2em] text-white">{item.title}</p>
                            {item.href ? (
                              <a
                                className="mt-2 inline-flex text-base text-white transition hover:text-white"
                                href={item.href}
                                rel={item.external ? 'noreferrer' : undefined}
                                target={item.external ? '_blank' : undefined}
                              >
                                {item.value}
                              </a>
                            ) : (
                              <p className="mt-2 text-base text-white">{item.value}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {standalone && (
                  <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/8 p-4 text-white">
                    <p className="text-sm leading-7">
                      For enterprise deployments, leased lines, or managed branch networking, our network consultants can prepare a tailored proposal.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>

            <motion.form
              id="apply-now"
              action="https://api.web3forms.com/submit"
              aria-describedby={submitStatus.type === 'error' ? statusId : undefined}
              className="glass-panel rounded-[2rem] p-5 sm:p-6"
              initial={{ opacity: 0, y: 24 }}
              method="POST"
              noValidate
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              onSubmit={handleSubmit}
            >
              <input name="access_key" type="hidden" value={web3formsAccessKey} />
              <input name="subject" type="hidden" value="New Contact Form Submission" />
              <input autoComplete="off" className="sr-only" name="botcheck" tabIndex="-1" type="text" />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-950">Full Name</span>
                  <input
                    autoComplete="name"
                    className={inputClasses(Boolean(errors.name))}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={touched.name && errors.name ? `${statusId}-name` : undefined}
                    name="name"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    value={form.name}
                  />
                  {touched.name && errors.name && <p className="text-sm text-slate-950" id={`${statusId}-name`}>{errors.name}</p>}
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-950">Email Address</span>
                  <input
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    className={inputClasses(Boolean(errors.email))}
                    aria-describedby={touched.email && errors.email ? `${statusId}-email` : undefined}
                    name="email"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    type="email"
                    value={form.email}
                  />
                  {touched.email && errors.email && <p className="text-sm text-slate-950" id={`${statusId}-email`}>{errors.email}</p>}
                </label>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-950">Phone Number</span>
                  <input
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={touched.phone && errors.phone ? `${statusId}-phone` : undefined}
                    autoComplete="tel"
                    className={inputClasses(Boolean(errors.phone))}
                    name="phone"
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[6-9][0-9]{9}"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="Enter 10-digit number"
                    required
                    value={form.phone}
                  />
                  {touched.phone && errors.phone && <p className="text-sm text-slate-950" id={`${statusId}-phone`}>{errors.phone}</p>}
                </label>
              </div>
              <div className="mt-4">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-950">City / Area</span>
                  <input
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={touched.city && errors.city ? `${statusId}-city` : undefined}
                    autoComplete="address-level2"
                    className={inputClasses(Boolean(errors.city))}
                    name="city"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="Tell us your locality"
                    required
                    value={form.city}
                  />
                  {touched.city && errors.city && <p className="text-sm text-slate-950" id={`${statusId}-city`}>{errors.city}</p>}
                </label>
              </div>
              <div className="mt-4">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-950">Message</span>
                  <textarea
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={touched.message && errors.message ? `${statusId}-message` : undefined}
                    className={inputClasses(Boolean(errors.message), true)}
                    name="message"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="Share your requirement"
                    required
                    value={effectiveMessage}
                  />
                  {touched.message && errors.message && <p className="text-sm text-slate-950" id={`${statusId}-message`}>{errors.message}</p>}
                </label>
              </div>
              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Button disabled={isSubmitting} type="submit">
                  {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                </Button>
                {submitStatus.type === 'error' && (
                  <p className="text-sm text-slate-950" id={statusId} role="alert">
                    {submitStatus.message}
                  </p>
                )}
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {contactStats.map((stat) => (
                  <CountUpStat key={stat.label} label={stat.label} suffix={stat.suffix} value={stat.value} />
                ))}
              </div>

              <motion.div
                className="mt-5 overflow-hidden rounded-[1.7rem] border border-white/65 bg-white/55 shadow-[0_28px_70px_-40px_rgba(15,23,42,0.18)] backdrop-blur-xl"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08 }}
              >
                <div className="relative aspect-[16/7] overflow-hidden">
                  <img
                    alt="Customer support team assisting broadband users with fast service and setup guidance"
                    className="h-full w-full object-cover"
                    loading="lazy"
                    src={contactServiceHeroImage}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.02)_0%,rgba(15,23,42,0.16)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <div className="rounded-[1.25rem] border border-white/35 bg-white/18 px-4 py-3 text-white backdrop-blur-md">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/85">Service quality</p>
                      <p className="mt-2 text-sm font-medium leading-6 text-white sm:text-[0.95rem]">
                        Expert guidance, responsive support, and clean installation help from first enquiry to activation.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.form>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[130] flex items-center justify-center px-4 py-6 sm:px-6"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
          >
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 bg-slate-950/55 backdrop-blur-md"
              onClick={handleCloseSuccessModal}
            />
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              aria-describedby={successModalDescriptionId}
              aria-labelledby={successModalTitleId}
              className="relative w-full max-w-md rounded-[1.85rem] border border-white/55 bg-white/95 p-6 text-center shadow-[0_34px_90px_-42px_rgba(15,23,42,0.85)] backdrop-blur-xl sm:p-7"
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              role="dialog"
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shadow-[0_18px_45px_-24px_rgba(16,185,129,0.48)]">
                <svg aria-hidden="true" className="h-8 w-8" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M5 12.5 9.2 16.7 19 7.5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.4"
                  />
                </svg>
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-slate-950" id={successModalTitleId}>Request Sent Successfully</h3>
              <p className="mt-3 text-sm leading-7 text-slate-950 sm:text-[0.98rem]" id={successModalDescriptionId}>
                Thank you for reaching out. We have received your enquiry, and our team will contact you shortly with the next steps.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <button
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:border-slate-300 hover:bg-slate-50"
                  onClick={handleCloseSuccessModal}
                  ref={successCloseButtonRef}
                  type="button"
                >
                  Close
                </button>
                <Button className="min-h-11" onClick={handleCloseSuccessModal} type="button">
                  OK
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Contact

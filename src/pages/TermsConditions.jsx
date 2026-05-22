import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import pageBackground from '../assets/images/page-banners/terms-service-banner.png'
import AnimatedBlob from '../components/ui/AnimatedBlob'
import { contactDetails } from '../data/contact'

const termsSections = [
  {
    title: '1. Acceptance of Terms',
    paragraphs: [
      'By using this website or submitting an enquiry through it, you acknowledge that you have read and understood these Terms & Conditions as they relate to website use and service communication.',
      'If you do not agree with these terms, please discontinue use of the website and contact Zennet Technologies Pvt Ltd directly for clarification.',
    ],
  },
  {
    title: '2. Services Provided',
    paragraphs: [
      'Zennet Technologies Pvt Ltd provides information relating to broadband plans, service enquiries, contact support, and related ISP or networking services through this website.',
      'Actual service availability, installation feasibility, and final activation remain subject to operational review and network coverage.',
    ],
  },
  {
    title: '3. Plan Information',
    paragraphs: [
      'Plan details shown on the website are intended to reflect the current available offerings as accurately as possible. However, plans, speeds, rental structures, promotional offers, and related service information may change from time to time.',
      'Users should confirm the latest commercial and service terms with Zennet Technologies Pvt Ltd before making a purchase decision.',
    ],
  },
  {
    title: '4. User Responsibilities',
    paragraphs: [
      'You agree to provide accurate and complete information while submitting service enquiries or requesting callbacks through the website.',
      'You are responsible for ensuring that your contact details and location details are correct so our team can evaluate service availability and respond appropriately.',
    ],
  },
  {
    title: '5. Installation and Service Availability',
    paragraphs: [
      'Broadband installation and activation are subject to technical feasibility, network coverage, infrastructure readiness, and operational approval in the requested area.',
      'Zennet Technologies Pvt Ltd may decline or delay service activation where installation conditions, access, or coverage limitations affect delivery.',
    ],
  },
  {
    title: '6. Payments and Renewals',
    paragraphs: [
      'Any payment obligations, renewals, billing cycles, or service continuation terms are governed by the specific plan selected and the commercial terms communicated at the time of onboarding or renewal.',
      'Customers should review billing and tenure details carefully before completing a service order.',
    ],
  },
  {
    title: '7. Fair Usage and Network Policy',
    paragraphs: [
      'Users are expected to use services in a lawful and responsible manner. Zennet Technologies Pvt Ltd may apply network management practices, fair usage controls, or service rules where required to maintain service quality and protect network stability.',
    ],
    bullets: [
      'Do not misuse network resources or attempt unauthorized access',
      'Do not engage in unlawful, abusive, or harmful online activity through the service',
      'Cooperate with reasonable technical and support processes when issues are being investigated',
    ],
  },
  {
    title: '8. Service Interruptions',
    paragraphs: [
      'Service performance may be affected by maintenance, outages, infrastructure conditions, third-party dependencies, weather events, or technical faults.',
      'While Zennet Technologies Pvt Ltd works to maintain reliability, uninterrupted or error-free service cannot be guaranteed at all times.',
    ],
  },
  {
    title: '9. Limitation of Liability',
    paragraphs: [
      'To the extent permitted by applicable law, Zennet Technologies Pvt Ltd shall not be liable for indirect, incidental, or consequential losses arising from website use, enquiry delays, temporary outages, or third-party service dependencies.',
      'This website is intended to support information access and customer communication, not to replace formal service agreements or operational confirmations.',
    ],
  },
  {
    title: '10. Website Usage',
    paragraphs: [
      'You may use this website only for lawful purposes related to obtaining information, contacting the company, or requesting services.',
      'Any misuse of the website, including attempts to disrupt functionality, collect unauthorized data, or interfere with normal operations, is prohibited.',
    ],
  },
  {
    title: '11. Changes to Terms',
    paragraphs: [
      'Zennet Technologies Pvt Ltd may update these Terms & Conditions from time to time. Updated content may be posted on this page to reflect operational, legal, or website-related changes.',
    ],
  },
  {
    title: '12. Contact Information',
    paragraphs: [
      'If you have questions regarding these Terms & Conditions, please contact Zennet Technologies Pvt Ltd using the details below.',
    ],
  },
]

function TermsConditions() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <>
      <section className="page-hero-section relative overflow-hidden">
        <div className="brand-dark-bg absolute inset-0 -z-10" />
        <div
          className="absolute inset-0 -z-10 opacity-55"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(20, 33, 61, 0.58) 0%, rgba(31, 58, 115, 0.42) 34%, rgba(66, 88, 199, 0.24) 100%), url(${pageBackground})`,
            backgroundPosition: 'right center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
          }}
        />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgba(225,29,72,0.2),transparent_24%),radial-gradient(circle_at_78%_24%,rgba(225,29,72,0.14),transparent_20%),radial-gradient(circle_at_62%_65%,rgba(239,68,68,0.14),transparent_24%)]" />
        <div className="container-shell">
          <motion.div
            className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.2rem] border border-white/12 px-6 py-10 text-center shadow-[0_28px_80px_-40px_rgba(2,6,23,0.58)] sm:px-8 sm:py-12 lg:px-10"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <AnimatedBlob
              className="pointer-events-none absolute left-[-2%] top-[-10%] h-44 w-44 opacity-18 blur-sm"
              innerClassName="h-full w-full bg-white/16"
              duration={10}
            />
            <AnimatedBlob
              className="pointer-events-none absolute bottom-[-18%] right-[14%] h-56 w-56 opacity-15 blur-md"
              innerClassName="h-full w-full bg-white/15"
              duration={12}
              delay={0.7}
            />
            <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white backdrop-blur">
              Legal Information
            </span>
            <h1 className="mt-5 text-[clamp(2.1rem,4vw,3.85rem)] font-semibold leading-tight tracking-tight text-white">
              Terms & Conditions
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-[clamp(1rem,1.2vw,1.1rem)] leading-7 text-white">
              Review the general website and service terms related to broadband enquiries, plan information, and customer interactions with Zennet Technologies Pvt Ltd.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="page-section brand-soft-bg">
        <div className="container-shell">
          <motion.div
            className="mx-auto max-w-5xl rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_28px_70px_-42px_rgba(15,23,42,0.18)] sm:p-8 lg:p-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <div className="border-b border-slate-200 pb-6">
              <p className="text-sm leading-7 text-slate-950">
                These Terms & Conditions provide general guidance for visitors using the Zenfiber / Zennet website and interacting with service-related information presented online.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {termsSections.map((section, index) => {
                const isOpen = openIndex === index

                return (
                  <article
                    key={section.title}
                    className="soft-accent-card overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white/90 shadow-[0_22px_60px_-45px_rgba(15,23,42,0.24)] transition duration-300 hover:-translate-y-1 hover:border-rose-200/80 hover:shadow-[0_28px_80px_-42px_rgba(15,23,42,0.3)]"
                  >
                    <button
                      aria-controls={`terms-section-${index}`}
                      aria-expanded={isOpen}
                      className="soft-accent-button group flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition duration-300 sm:px-6"
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      type="button"
                    >
                      <h2 className="text-xl font-semibold text-slate-950 transition duration-300 group-hover:translate-x-1 sm:text-2xl">{section.title}</h2>
                      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700 transition duration-300 group-hover:scale-105 group-hover:border-rose-200 group-hover:bg-gradient-to-br group-hover:from-rose-50 group-hover:to-cyan-50 group-hover:text-rose-500">
                        <span className="absolute h-0.5 w-4 rounded-full bg-current" />
                        <span
                          className={`absolute h-4 w-0.5 rounded-full bg-current transition duration-300 ${isOpen ? 'scale-y-0 rotate-90' : 'scale-y-100 rotate-0'}`}
                        />
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                      id={`terms-section-${index}`}
                      role="region"
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-slate-200/80 px-5 pb-5 pt-2 sm:px-6 sm:pb-6">
                          <div className="space-y-4 text-[0.98rem] leading-8 text-slate-950">
                            {section.paragraphs.map((paragraph) => (
                              <p key={paragraph}>{paragraph}</p>
                            ))}
                          </div>
                          {section.bullets && (
                            <ul className="mt-4 space-y-3 text-[0.98rem] leading-8 text-slate-950">
                              {section.bullets.map((bullet) => (
                                <li key={bullet} className="flex gap-3">
                                  <span className="mt-3 h-2 w-2 rounded-full bg-gradient-to-r from-rose-500 to-rose-400" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {section.title === '12. Contact Information' && (
                            <div className="mt-5 rounded-[1.5rem] border border-slate-200 bg-slate-50/90 p-5 text-slate-950">
                              <p><span className="font-semibold text-slate-950">Company:</span> Zennet Technologies Pvt Ltd</p>
                              <p><span className="font-semibold text-slate-950">Mobile:</span> {contactDetails.phoneDisplay}</p>
                              <p><span className="font-semibold text-slate-950">Email:</span> {contactDetails.email}</p>
                              <p><span className="font-semibold text-slate-950">Address:</span> {contactDetails.address}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="mt-10 rounded-[1.5rem] border border-slate-200 bg-slate-50/90 p-5 text-sm leading-7 text-slate-950 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.14)]">
              This page is provided for general information purposes. For official legal requirements, please contact Zennet Technologies Pvt Ltd.
            </div>

            <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
              <Link className="hover-shimmer-link legal-inline-link text-slate-950" to="/privacy-policy">
                <span>View Privacy Policy</span>
                <span aria-hidden="true" className="hover-link-arrow">→</span>
              </Link>
              <Link className="hover-shimmer-link legal-inline-link text-slate-950" to="/contact">
                <span>Contact Zennet</span>
                <span aria-hidden="true" className="hover-link-arrow">→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default TermsConditions

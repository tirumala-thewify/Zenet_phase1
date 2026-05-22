import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import pageBackground from '../assets/images/page-banners/privacy-security-banner.png'
import AnimatedBlob from '../components/ui/AnimatedBlob'
import { contactDetails } from '../data/contact'

const privacySections = [
  {
    title: '1. Introduction',
    paragraphs: [
      'Zennet Technologies Pvt Ltd values your privacy and is committed to protecting the personal information you share through this website and related service enquiries.',
      'This Privacy Policy explains the types of information we may collect, how we use it, and the choices available to you when you interact with our website or request broadband services.',
    ],
  },
  {
    title: '2. Information We Collect',
    paragraphs: [
      'We may collect information you provide directly, including your name, phone number, email address, city or area, and details about your broadband or service requirements.',
      'We may also collect limited technical information such as device type, browser type, IP address, pages visited, and approximate usage analytics that help us improve the website experience.',
    ],
    bullets: [
      'Personal contact details submitted through forms or enquiries',
      'Location or service-area information relevant to availability checks',
      'Basic website usage data collected through cookies or analytics tools',
    ],
  },
  {
    title: '3. How We Use Your Information',
    paragraphs: [
      'Zennet Technologies Pvt Ltd may use your information to respond to enquiries, confirm service availability, suggest suitable plans, coordinate installations, improve customer support, and maintain website security.',
      'We may also use information for internal reporting, troubleshooting, and service communication where reasonably necessary for customer assistance.',
    ],
  },
  {
    title: '4. Service Enquiry and Contact Forms',
    paragraphs: [
      'When you submit a contact or service enquiry form, we use the details you provide to connect you with our team, review your requirement, and respond through phone, email, or messaging platforms as appropriate.',
      'Please avoid sharing unnecessary sensitive information through the website forms.',
    ],
  },
  {
    title: '5. Cookies and Website Usage',
    paragraphs: [
      'Our website may use cookies or similar technologies to improve functionality, remember preferences, and understand how visitors use the site.',
      'These tools help us maintain performance and improve page content, navigation, and user experience.',
    ],
  },
  {
    title: '6. Data Protection and Security',
    paragraphs: [
      'We apply reasonable administrative, technical, and operational measures to protect collected information from unauthorized access, misuse, alteration, or disclosure.',
      'While we aim to use appropriate safeguards, no website or internet transmission can be guaranteed to be completely secure.',
    ],
  },
  {
    title: '7. Sharing of Information',
    paragraphs: [
      'We do not sell your personal information. Information may be shared only where necessary for operational support, service coordination, legal compliance, or protection of our rights and network operations.',
      'Any such sharing is limited to what is reasonably required for the relevant purpose.',
    ],
  },
  {
    title: '8. Third-Party Services',
    paragraphs: [
      'This website may include links or integrations related to maps, email, analytics, messaging, or other third-party services. Their privacy practices are governed by their own policies.',
      'We encourage users to review third-party privacy terms before submitting information through external platforms.',
    ],
  },
  {
    title: '9. User Rights',
    paragraphs: [
      'You may contact Zennet Technologies Pvt Ltd to request updates or corrections to the personal information you have submitted through this website.',
      'You may also ask questions about how your enquiry information is being used for customer communication and support purposes.',
    ],
  },
  {
    title: '10. Updates to This Policy',
    paragraphs: [
      'We may update this Privacy Policy from time to time to reflect operational, legal, or website-related changes. Updated versions will be posted on this page with revised content as needed.',
    ],
  },
  {
    title: '11. Contact Information',
    paragraphs: [
      'For questions regarding this Privacy Policy or your information, please contact Zennet Technologies Pvt Ltd using the details below.',
    ],
  },
]

function PrivacyPolicy() {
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
              Privacy Policy
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-[clamp(1rem,1.2vw,1.1rem)] leading-7 text-white">
              Learn how Zennet Technologies Pvt Ltd collects, uses, and protects information shared through this website and broadband service enquiries.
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
                This Privacy Policy applies to the Zenfiber / Zennet website and related service enquiry interactions managed by Zennet Technologies Pvt Ltd.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {privacySections.map((section, index) => {
                const isOpen = openIndex === index

                return (
                  <article
                    key={section.title}
                    className="soft-accent-card overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white/90 shadow-[0_22px_60px_-45px_rgba(15,23,42,0.24)] transition duration-300 hover:-translate-y-1 hover:border-rose-200/80 hover:shadow-[0_28px_80px_-42px_rgba(15,23,42,0.3)]"
                  >
                    <button
                      aria-controls={`privacy-section-${index}`}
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
                      id={`privacy-section-${index}`}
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
                          {section.title === '11. Contact Information' && (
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
              <Link className="hover-shimmer-link legal-inline-link text-slate-950" to="/terms-and-conditions">
                <span>View Terms & Conditions</span>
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

export default PrivacyPolicy

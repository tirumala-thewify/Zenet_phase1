import { FaEnvelope, FaLocationDot, FaPhoneVolume, FaWhatsapp } from 'react-icons/fa6'
import logo from '../../assets/images/logo/zennet-logo.png'
import { contactDetails } from '../../data/contact'
import AnimatedIcon from '../ui/AnimatedIcon'
import SmartLink from '../ui/SmartLink'

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Plans', to: '/plans' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
]

const socials = [
  { label: 'WhatsApp', icon: FaWhatsapp, href: contactDetails.whatsappHref, external: true, variant: 'pulse' },
  { label: 'Call', icon: FaPhoneVolume, href: contactDetails.phoneHref, variant: 'ring' },
  { label: 'Email', icon: FaEnvelope, href: contactDetails.emailHref, variant: 'hover' },
  { label: 'Map', icon: FaLocationDot, href: contactDetails.mapsHref, external: true, variant: 'float' },
]

const planLinks = [
  'Zen Mini',
  'Zen Smart',
  'Zen Essential',
  'Zen Premium',
  'Zen Unlimited',
  'Zen Superfast',
]

function Footer({ onOpenPrivacyPreferences }) {
  return (
    <footer className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] text-slate-950">
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_18%_18%,rgba(39,184,242,0.1),transparent_22%),radial-gradient(circle_at_78%_22%,rgba(39,184,242,0.08),transparent_18%),radial-gradient(circle_at_50%_100%,rgba(15,23,42,0.04),transparent_30%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-px bg-slate-200/80" />
      <div className="pointer-events-none absolute inset-x-10 bottom-0 z-0 h-px bg-slate-200/70" />
      <div className="container-shell relative py-14 sm:py-16">
        <div className="rounded-[2rem] border border-white/65 bg-white/55 p-6 shadow-[0_28px_90px_-46px_rgba(15,23,42,0.18)] backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.75fr_0.75fr_1fr]">
            <div>
            <SmartLink
              aria-label="Zennet Technologies Pvt Ltd home"
              className="inline-flex overflow-hidden rounded-[1.4rem] border border-white/70 bg-white px-3 py-1.5 shadow-[0_18px_45px_-26px_rgba(15,23,42,0.18)]"
              to="/"
            >
              <img
                alt="Zennet Technologies Pvt Ltd logo"
                className="h-[4.75rem] w-auto object-contain object-left sm:h-[5.4rem]"
                src={logo}
              />
            </SmartLink>
              <p className="mt-5 max-w-md text-[1.03rem] leading-8 text-slate-700">
                Zennet delivers modern unlimited broadband with dependable support, practical pricing, and home-focused internet plans.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-slate-950">Quick Links</h4>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {footerLinks.map((link) => (
                  <SmartLink key={link.to} className="hover-shimmer-link text-slate-700 hover:text-slate-950 focus-visible:text-slate-950" to={link.to}>
                    <span>{link.label}</span>
                    <span aria-hidden="true" className="hover-link-arrow">→</span>
                  </SmartLink>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-slate-950">Plan Links</h4>
              <div className="mt-5 flex flex-col gap-3">
                {planLinks.map((plan) => (
                  <SmartLink key={plan} className="hover-shimmer-link text-slate-700 hover:text-slate-950 focus-visible:text-slate-950" to="/plans">
                    <span>{plan}</span>
                    <span aria-hidden="true" className="hover-link-arrow">→</span>
                  </SmartLink>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-slate-950">Contact</h4>
              <div className="mt-5 space-y-3 text-slate-700">
                <a className="inline-flex transition hover:text-slate-950" href={contactDetails.phoneHref}>
                  {contactDetails.phoneDisplay}
                </a> <br></br>
                <a className="inline-flex transition hover:text-slate-950" href={contactDetails.emailHref}>
                  {contactDetails.email}
                </a>
                <p>24/7 Technical Support</p>
                <a
                  className="inline-flex transition hover:text-slate-950"
                  href={contactDetails.mapsHref}
                  rel="noreferrer"
                  target="_blank"
                >
                  {contactDetails.address}
                </a>
              </div>
              <div className="mt-6 flex items-center gap-3">
                {socials.map((social) => {
                  return (
                    <a
                      key={social.label}
                      aria-label={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/45 text-slate-700 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:border-[#27b8f2]/40 hover:bg-[#27b8f2]/10 hover:text-slate-950"
                      href={social.href}
                      rel={social.external ? 'noreferrer' : undefined}
                      target={social.external ? '_blank' : undefined}
                    >
                      <AnimatedIcon icon={social.icon} variant={social.variant} />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
          <div className="mt-12 flex flex-col gap-3 border-t border-slate-200/80 pt-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Zenfiber Website for Zennet Technologies Pvt Ltd. All rights reserved.</p>
            <button
              className="w-fit text-slate-700 transition hover:text-slate-950"
              onClick={onOpenPrivacyPreferences}
              type="button"
            >
              Privacy Preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

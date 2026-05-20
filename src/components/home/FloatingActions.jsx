import { useEffect, useState } from 'react'
import { FaArrowUp, FaPhoneVolume, FaWhatsapp } from 'react-icons/fa6'
import { contactDetails } from '../../data/contact'
import AnimatedIcon from '../ui/AnimatedIcon'

function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    let ticking = false

    const updateShowTop = () => {
      const nextShowTop = window.scrollY > 420
      setShowTop((current) => (current === nextShowTop ? current : nextShowTop))
      ticking = false
    }

    const handleScroll = () => {
      if (ticking) {
        return
      }

      ticking = true
      window.requestAnimationFrame(updateShowTop)
    }

    updateShowTop()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-xl text-white shadow-[0_16px_40px_-18px_rgba(37,211,102,0.95)] transition duration-300 hover:-translate-y-1 hover:scale-105"
        href={contactDetails.whatsappHref}
        rel="noreferrer"
        target="_blank"
      >
        <AnimatedIcon icon={FaWhatsapp} variant="pulse" />
      </a>
      <a
        aria-label="Call now"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-rose-500 to-orange-500 text-lg text-white shadow-[0_16px_40px_-18px_rgba(15,23,42,0.38)] transition duration-300 hover:-translate-y-1 hover:scale-105"
        href={contactDetails.phoneHref}
      >
        <AnimatedIcon icon={FaPhoneVolume} variant="ring" />
      </a>
      <button
        aria-label="Scroll to top"
        className={`flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-white shadow-[0_16px_40px_-18px_rgba(15,23,42,0.95)] transition duration-300 hover:-translate-y-1 hover:scale-105 ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
        }`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        type="button"
      >
        <AnimatedIcon icon={FaArrowUp} variant="nudge" />
      </button>
    </div>
  )
}

export default FloatingActions

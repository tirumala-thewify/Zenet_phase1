import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FaBars, FaBolt, FaXmark } from 'react-icons/fa6'
import { NavLink, useLocation } from 'react-router-dom'
import logo from '../../assets/images/logo/zennet-logo.png'
import Button from '../ui/Button'
import AnimatedIcon from '../ui/AnimatedIcon'
import SmartLink from '../ui/SmartLink'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
]

function Navbar() {
  const navRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hasScrolledPastThreshold, setHasScrolledPastThreshold] = useState(false)
  const location = useLocation()
  const { pathname, search, hash } = location
  const isTopState = !hasScrolledPastThreshold

  const handleSamePageNav = (target) => (event) => {
    if (pathname === target && search === '' && hash === '') {
      event.preventDefault()
      setOpen(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  useEffect(() => {
    let ticking = false

    const updateScrolledState = () => {
      const y = window.scrollY
      const nextScrolled = y > 8
      const nextPastThreshold = y > 32

      setScrolled((current) => (current === nextScrolled ? current : nextScrolled))
      setHasScrolledPastThreshold((current) => (current === nextPastThreshold ? current : nextPastThreshold))
      ticking = false
    }

    const handleScroll = () => {
      if (ticking) {
        return
      }

      ticking = true
      window.requestAnimationFrame(updateScrolledState)
    }

    updateScrolledState()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useLayoutEffect(() => {
    const nav = navRef.current

    if (!nav) {
      return undefined
    }

    const root = document.documentElement
    let frameId = 0

    const updateNavbarHeight = () => {
      window.cancelAnimationFrame(frameId)
      frameId = window.requestAnimationFrame(() => {
        const { bottom } = nav.getBoundingClientRect()
        root.style.setProperty('--navbar-height', `${Math.ceil(bottom)}px`)
      })
    }

    updateNavbarHeight()

    const resizeObserver = new ResizeObserver(updateNavbarHeight)
    resizeObserver.observe(nav)
    window.addEventListener('resize', updateNavbarHeight)

    return () => {
      window.cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      window.removeEventListener('resize', updateNavbarHeight)
    }
  }, [open, hasScrolledPastThreshold, pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-300 ease-out ${
        isTopState ? 'px-0 pt-0' : 'px-3 pt-3 sm:px-4'
      }`}
    >
      <nav
        ref={navRef}
        className={`mx-auto flex w-full items-center justify-between will-change-[max-width,border-radius,padding,background-color,border-color,box-shadow] transition-[max-width,border-radius,padding,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isTopState
            ? 'max-w-none rounded-none border-0 bg-white/92 px-4 py-2.5 shadow-none backdrop-blur-xl sm:px-5 lg:px-6'
            : scrolled
              ? 'max-w-7xl rounded-[1.5rem] border border-white/60 bg-white/82 px-4 py-2.5 shadow-[0_22px_55px_-28px_rgba(15,23,42,0.22)] backdrop-blur-xl sm:px-5'
              : 'max-w-7xl rounded-[1.5rem] border border-white/12 bg-slate-950/28 px-4 py-2.5 shadow-[0_16px_40px_-24px_rgba(15,23,42,0.5)] backdrop-blur-xl sm:px-5 lg:px-6'
        }`}
      >
        <SmartLink
          aria-label="Zennet Technologies Pvt Ltd home"
          className="flex items-center"
          to="/"
        >
          <div className="overflow-hidden rounded-[1.2rem] border border-white/30 bg-white/92 px-2.5 py-1 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.45)] backdrop-blur">
            <img
              alt="Zennet Technologies Pvt Ltd logo"
              className="h-14 w-auto object-contain object-center sm:h-[4rem] lg:h-[4.5rem]"
              src={logo}
            />
          </div>
        </SmartLink>

        <div className="ml-auto hidden items-center gap-2 lg:flex lg:pr-3">
          {links.map((link) => (
            <NavLink
              key={link.to}
              onClick={handleSamePageNav(link.to)}
              to={link.to}
              className={({ isActive }) =>
                `group relative overflow-hidden rounded-full px-3 py-2 text-[0.95rem] font-extrabold transition duration-300 ${
                  isActive
                    ? `${isTopState ? 'bg-slate-900 text-white shadow-lg shadow-slate-300/20' : scrolled ? 'bg-slate-900 text-white shadow-lg shadow-slate-300/20' : 'bg-white/18 text-white shadow-lg shadow-rose-950/20'}`
                    : `${isTopState ? 'text-slate-950 hover:text-slate-950' : scrolled ? 'text-slate-950 hover:text-slate-950' : 'text-white hover:text-white'}`
                }`
              }
            >
              <span
                className={`pointer-events-none absolute inset-0 rounded-full transition duration-500 ${
                  isTopState || scrolled
                    ? 'bg-[linear-gradient(90deg,rgba(225,29,72,0.12),rgba(225,29,72,0.14))] opacity-0 translate-y-full group-hover:translate-y-0 group-hover:opacity-100'
                    : 'bg-[linear-gradient(90deg,rgba(255,255,255,0.14),rgba(255,255,255,0.08))] opacity-0 -translate-x-full group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              />
              <span className="relative transition duration-300 group-hover:tracking-[0.02em]">{link.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button to="/plans" variant="danger" className="px-6">
            View Our Plans
          </Button>
          <Button to="/contact" variant="danger" className="gap-2 px-6">
            <AnimatedIcon icon={FaBolt} variant="spark" />
            Apply Now
          </Button>
        </div>

        <button
          aria-controls="mobile-navigation-menu"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-md backdrop-blur-xl lg:hidden ${
            isTopState || scrolled ? 'border-slate-200/80 bg-white/90 text-slate-900' : 'border-white/16 bg-white/12 text-white'
          }`}
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <AnimatedIcon icon={FaXmark} variant="pulse" /> : <AnimatedIcon icon={FaBars} variant="hover" />}
        </button>
      </nav>

      {open && (
        <div
          className="mx-3 mt-3 rounded-3xl border border-white/10 bg-slate-950/92 p-5 text-white shadow-2xl backdrop-blur-xl lg:hidden sm:mx-5"
          id="mobile-navigation-menu"
        >
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={handleSamePageNav(link.to)}
                className={({ isActive }) =>
                  `group relative overflow-hidden rounded-2xl px-4 py-3 text-sm font-extrabold transition duration-300 ${
                    isActive ? 'bg-white/12 text-white' : 'text-white hover:text-white'
                  }`
                }
              >
                <span className="pointer-events-none absolute inset-0 rounded-2xl bg-[linear-gradient(90deg,rgba(225,29,72,0.12),rgba(225,29,72,0.12))] opacity-0 scale-[0.96] transition duration-300 group-hover:scale-100 group-hover:opacity-100" />
                <span className="relative transition duration-300 group-hover:translate-x-1">{link.label}</span>
              </NavLink>
            ))}
            <Button to="/plans" variant="light" className="w-full" onClick={() => setOpen(false)}>
              View Our Plans
            </Button>
            <Button to="/contact" variant="danger" className="w-full gap-2" onClick={() => setOpen(false)}>
              <AnimatedIcon icon={FaBolt} variant="spark" />
              Apply Now
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar

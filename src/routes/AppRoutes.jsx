import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import ConsentModal from '../components/layout/ConsentModal'
import Footer from '../components/layout/Footer'
import FloatingActions from '../components/home/FloatingActions'
import Navbar from '../components/layout/Navbar'
import ScrollToTop from '../components/layout/ScrollToTop'
import { clearConsent, defaultConsent, getStoredConsent, hasCompletedConsent, storeConsent } from '../utils/consent'

const AboutPage = lazy(() => import('../pages/AboutPage'))
const ContactPage = lazy(() => import('../pages/ContactPage'))
const Home = lazy(() => import('../pages/Home'))
const NotFound = lazy(() => import('../pages/NotFound'))
const PlansPage = lazy(() => import('../pages/PlansPage'))
const PrivacyPolicy = lazy(() => import('../pages/PrivacyPolicy'))
const TermsConditions = lazy(() => import('../pages/TermsConditions'))

function AppRoutes() {
  const location = useLocation()
  const navigate = useNavigate()
  const legalRoutes = ['/privacy-policy', '/terms-of-service', '/terms-and-conditions']
  const isLegalRoute = legalRoutes.includes(location.pathname)
  const [consent, setConsent] = useState(() => getStoredConsent())
  const shouldShowConsentModal = useMemo(
    () => !isLegalRoute && !hasCompletedConsent(consent),
    [consent, isLegalRoute],
  )

  useEffect(() => {
    const body = document.body
    const root = document.documentElement

    if (shouldShowConsentModal) {
      body.classList.add('consent-modal-open')
      root.classList.add('consent-modal-open')
    } else {
      body.classList.remove('consent-modal-open')
      root.classList.remove('consent-modal-open')
    }

    return () => {
      body.classList.remove('consent-modal-open')
      root.classList.remove('consent-modal-open')
    }
  }, [shouldShowConsentModal])

  const handleAccept = (nextConsent) => {
    storeConsent(nextConsent)
    setConsent(nextConsent)
    navigate(location.pathname === '/' ? '/' : location.pathname, { replace: true })
  }

  const handleDeny = () => {
    clearConsent()
    const nextConsent = {
      cookiesAccepted: false,
      hasRecordedChoice: true,
    }
    storeConsent(nextConsent)
    setConsent(nextConsent)
    navigate(location.pathname === '/' ? '/' : location.pathname, { replace: true })
  }

  const handleOpenPrivacyPreferences = () => {
    clearConsent()
    setConsent(defaultConsent)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar />
      <main className="app-shell" id="main-content">
        <Suspense fallback={<div className="route-loading-state" aria-live="polite">Loading page…</div>}>
          <Routes>
            <Route element={<Home />} path="/" />
            <Route element={<AboutPage />} path="/about" />
            <Route element={<PlansPage />} path="/plans" />
            <Route element={<ContactPage />} path="/contact" />
            <Route element={<PrivacyPolicy />} path="/privacy-policy" />
            <Route element={<Navigate replace to="/terms-and-conditions" />} path="/terms-of-service" />
            <Route element={<TermsConditions />} path="/terms-and-conditions" />
            <Route element={<NotFound />} path="*" />
          </Routes>
        </Suspense>
      </main>
      <FloatingActions />
      <Footer onOpenPrivacyPreferences={handleOpenPrivacyPreferences} />
      {shouldShowConsentModal && (
        <ConsentModal
          isOpen={shouldShowConsentModal}
          onAccept={handleAccept}
          onDeny={handleDeny}
        />
      )}
    </>
  )
}

export default AppRoutes

export const CONSENT_STORAGE_KEY = 'zennetConsentPreferences'

export const defaultConsent = {
  cookiesAccepted: false,
  hasRecordedChoice: false,
}

function normalizeConsent(value) {
  if (!value || typeof value !== 'object') {
    return defaultConsent
  }

  return {
    cookiesAccepted: Boolean(value.cookiesAccepted),
    hasRecordedChoice: Boolean(value.hasRecordedChoice),
  }
}

export function getStoredConsent() {
  if (typeof window === 'undefined') {
    return defaultConsent
  }

  try {
    const rawValue = window.localStorage.getItem(CONSENT_STORAGE_KEY)

    if (!rawValue) {
      return defaultConsent
    }

    return normalizeConsent(JSON.parse(rawValue))
  } catch {
    return defaultConsent
  }
}

export function hasCompletedConsent(consent) {
  return Boolean(consent.hasRecordedChoice)
}

export function storeConsent(consent) {
  if (typeof window === 'undefined') {
    return
  }

  const normalizedConsent = normalizeConsent(consent)
  window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(normalizedConsent))
}

export function clearConsent() {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.removeItem(CONSENT_STORAGE_KEY)
}

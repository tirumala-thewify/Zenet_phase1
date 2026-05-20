import { useEffect, useId, useRef } from 'react'

function ConsentModal({ isOpen, onAccept, onDeny }) {
  const descriptionId = useId()
  const acceptButtonRef = useRef(null)

  useEffect(() => {
    acceptButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key !== 'Tab') {
        return
      }

      const focusableElements = Array.from(
        document.querySelectorAll(
          '.consent-modal-card a[href], .consent-modal-card button, .consent-modal-card input',
        ),
      ).filter((element) => !element.hasAttribute('disabled'))

      if (focusableElements.length === 0) {
        return
      }

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      }

      if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  if (!isOpen) {
    return null
  }

  return (
    <div
      aria-describedby={descriptionId}
      aria-labelledby="privacy-terms-title"
      aria-modal="true"
      className="consent-modal-overlay"
      role="dialog"
    >
      <div className="consent-modal-card">
        <div className="consent-modal-topline">
          <span className="consent-modal-icon" aria-hidden="true">🍪</span>
          <div>
            <h2 className="consent-modal-heading" id="privacy-terms-title">
              Cookie Preferences
            </h2>
            <p className="consent-modal-mini-title" id={descriptionId}>
              Allow optional cookies to help improve performance and browsing experience. You can continue without allowing them.
            </p>
          </div>
        </div>

        <div className="consent-modal-actions">
          <button
            className="consent-modal-button"
            onClick={() =>
              onAccept({
                cookiesAccepted: true,
                hasRecordedChoice: true,
              })
            }
            ref={acceptButtonRef}
            type="button"
          >
            Allow
          </button>
          <button
            className="consent-modal-secondary-button"
            onClick={onDeny}
            type="button"
          >
            Deny
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConsentModal

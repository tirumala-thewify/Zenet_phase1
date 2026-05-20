import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const scrollStoragePrefix = 'zennet-scroll:'

function ScrollToTop() {
  const { hash, pathname, search } = useLocation()
  const navigationType = useNavigationType()
  const scrollKey = `${scrollStoragePrefix}${pathname}${search}`

  useEffect(() => {
    return () => {
      window.sessionStorage.setItem(
        scrollKey,
        JSON.stringify({ x: window.scrollX, y: window.scrollY }),
      )
    }
  }, [scrollKey])

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))

      const scrollToTarget = () => {
        const target = document.getElementById(id)

        if (!target) {
          return false
        }

        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return true
      }

      if (scrollToTarget()) {
        return undefined
      }

      const frame = window.requestAnimationFrame(scrollToTarget)
      return () => window.cancelAnimationFrame(frame)
    }

    if (navigationType === 'POP') {
      const savedScroll = window.sessionStorage.getItem(scrollKey)

      if (savedScroll) {
        try {
          const { x = 0, y = 0 } = JSON.parse(savedScroll)
          window.scrollTo({ left: x, top: y, behavior: 'auto' })
          return undefined
        } catch {
          window.sessionStorage.removeItem(scrollKey)
        }
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
    return undefined
  }, [hash, navigationType, pathname, scrollKey])

  return null
}

export default ScrollToTop

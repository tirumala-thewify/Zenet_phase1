import { Link, useLocation, useResolvedPath } from 'react-router-dom'

function SmartLink({ children, onClick, to, ...props }) {
  const location = useLocation()
  const resolvedTarget = useResolvedPath(to)

  const handleClick = (event) => {
    onClick?.(event)

    if (event.defaultPrevented) {
      return
    }

    const isSamePath = location.pathname === resolvedTarget.pathname
    const isSameSearch = location.search === resolvedTarget.search
    const isSameHash = location.hash === resolvedTarget.hash

    if (isSamePath && isSameSearch && isSameHash) {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <Link onClick={handleClick} to={to} {...props}>
      {children}
    </Link>
  )
}

export default SmartLink

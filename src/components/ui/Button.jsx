import SmartLink from './SmartLink'

function sharedClasses(variant) {
  const base =
    'inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-5 py-2.5 text-center text-[0.95rem] font-semibold leading-tight tracking-tight transition duration-300 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2 focus:ring-offset-transparent disabled:cursor-not-allowed disabled:opacity-70'

  const variants = {
    primary:
      'bg-gradient-to-r from-rose-600 to-rose-500 text-white shadow-[0_22px_55px_-22px_rgba(15,23,42,0.34)] hover:-translate-y-0.5 hover:shadow-[0_28px_65px_-22px_rgba(15,23,42,0.42)]',
    secondary:
      'border border-white/20 bg-white/10 text-white shadow-[0_16px_45px_-26px_rgba(2,6,23,0.65)] backdrop-blur-xl hover:border-white/30 hover:bg-white/14',
    danger:
      'bg-gradient-to-r from-rose-600 via-rose-500 to-rose-500 text-white shadow-[0_22px_60px_-24px_rgba(15,23,42,0.34)] hover:-translate-y-0.5 hover:shadow-[0_28px_70px_-26px_rgba(15,23,42,0.42)]',
    light:
      'border border-slate-200 bg-white text-slate-950 shadow-[0_18px_48px_-28px_rgba(15,23,42,0.18)] hover:border-slate-300 hover:bg-slate-50',
  }

  return `${base} ${variants[variant] ?? variants.primary}`
}

function Button({ children, to, href, variant = 'primary', type = 'button', className = '', ...props }) {
  const classes = `${sharedClasses(variant)} ${className}`.trim()

  if (to) {
    return (
      <SmartLink className={classes} to={to} {...props}>
        {children}
      </SmartLink>
    )
  }

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  )
}

export default Button

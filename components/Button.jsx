'use client'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const baseStyles = 'font-semibold rounded-lg transition-all duration-300 inline-flex items-center justify-center'

  const variants = {
    primary: 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 hover:from-emerald-600 hover:to-cyan-600 hover:shadow-lg hover:shadow-emerald-500/20 hover:-translate-y-0.5',
    secondary: 'bg-slate-800 text-slate-100 border-2 border-slate-700 hover:border-emerald-500 hover:text-emerald-400',
    outline: 'border-2 border-emerald-500 text-emerald-400 hover:bg-emerald-500/10',
    ghost: 'text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50',
  }

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

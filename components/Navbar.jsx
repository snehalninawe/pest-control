
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { ShieldCheck } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname() // ✅ current route

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => setIsOpen(!isOpen)

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'AI Tools', href: '/ai-tools' },
    { label: 'About', href: '/about' },
    { label: 'Booking', href: '/booking' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled
        ? 'bg-slate-950/95 backdrop-blur border-b border-slate-800 shadow-xl shadow-emerald-500/5'
        : 'bg-gradient-to-b from-slate-950/50 to-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}



          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-lg flex items-center justify-center relative group-hover:scale-110 transition-transform">
              <ShieldCheck className="text-slate-950" size={18} />
            </div>

            <span className="inline text-lg sm:inline sm:text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              GreenShield
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors ${pathname === link.href
                  ? 'text-emerald-400' // ✅ Active color
                  : 'text-slate-400 hover:text-emerald-400'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="tel:+1234567890"
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-slate-950 font-medium hover:shadow-lg hover:shadow-emerald-500/20 transition-all"
            >
              <Phone size={18} />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-slate-900/95 border-t border-slate-800 backdrop-blur-sm py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`block px-4 py-2 rounded transition-colors ${pathname === link.href
                  ? 'text-emerald-400 bg-slate-800/50' // ✅ Active mobile
                  : 'text-slate-400 hover:text-emerald-400 hover:bg-slate-800/50'
                  }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <a
              href="tel:+1234567890"
              className="block px-4 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 rounded font-medium text-center hover:from-emerald-600 hover:to-cyan-600 transition-all"
            >
              Call Now
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
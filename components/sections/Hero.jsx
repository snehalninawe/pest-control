

'use client'

import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import Button from '@/components/Button'
import hero from '../../public/hero.jpg'
export default function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden pt-16 text-white">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat md:bg-fixed "
        style={{
          backgroundImage: "url(/hero.jpg)",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-slate-950/60"></div>
      </div>

      {/* Animated Premium Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="text-center max-w-4xl mx-auto mt-9">


          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-teal-400">
              Professional Pest Control
            </span>
            <br />
            <span className="text-slate-100">
              for Your Peace of Mind
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Keep your home and business pest-free with our expert, eco-friendly pest control solutions. Available 24/7 for emergencies and rapid response.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/booking">
              <Button size="lg" className="sm:px-8 sm:py-3 px-5 py-2 text-base font-semibold">
                Book an Appointment
              </Button>
            </Link>

            <a href="tel:+1234567890">
              <Button
                variant="secondary"
                size="lg"
                className="px-8 py-3 text-base font-semibold border border-cyan-500/50"
              >
                Call Now
              </Button>
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 md:gap-8 mb-16 max-w-xl mx-auto">
            <div className="sm:p-4 p-1 rounded-xl bg-slate-900/50 border border-slate-700 backdrop-blur-sm">
              <p className="font-bold text-emerald-400 text-lg md:text-3xl">500+</p>
              <p className="text-slate-400 text-xs md:text-sm mt-1">Happy Customers</p>
            </div>

            <div className="sm:p-4 p-1 rounded-xl bg-slate-900/50 border border-slate-700 backdrop-blur-sm">
              <p className="font-bold text-cyan-400 text-lg md:text-3xl">15+</p>
              <p className="text-slate-400 text-xs md:text-sm mt-1">Years Experience</p>
            </div>

            <div className="sm:p-4 p-1 rounded-xl bg-slate-900/50 border border-slate-700 backdrop-blur-sm">
              <p className="font-bold text-teal-400 text-lg md:text-3xl">24/7</p>
              <p className="text-slate-400 text-xs md:text-sm mt-1">Emergency Support</p>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll Icon */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-emerald-400" size={32} />
      </div>
    </section>
  )
}
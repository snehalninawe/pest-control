'use client'

import Link from 'next/link'
import Button from '@/components/Button'

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-green-500 to-blue-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Get Started?
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Don't let pests take over your home or business. Contact us today for a free inspection and get on the path to a pest-free environment.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/booking">
            <Button variant="secondary" size="lg">
              Book Free Inspection
            </Button>
          </Link>
          <a href="tel:+1234567890">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Call Now
            </Button>
          </a>
        </div>

        <p className="text-white/80 mt-8 text-sm">
          24/7 Emergency Service Available | Same-Day Appointments
        </p>
      </div>
    </section>
  )
}

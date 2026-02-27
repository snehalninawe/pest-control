
'use client'

import { useEffect, useState } from 'react'

export default function Stats() {
  const [stats, setStats] = useState([
    { label: 'Satisfied Customers', value: 0, target: 500 },
    { label: 'Treatments Completed', value: 0, target: 2500 },
    { label: 'Years of Experience', value: 0, target: 15 },
    { label: 'Success Rate', value: 0, target: 99 },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev =>
        prev.map(stat => ({
          ...stat,
          value: Math.min(
            stat.value + Math.ceil(stat.target / 50),
            stat.target
          ),
        }))
      )
    }, 30)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-14 sm:py-16 md:py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            By The Numbers
          </h2>
          <p className="text-sm sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            Our track record speaks for itself with proven results and happy customers
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-4 sm:p-6 rounded-xl bg-white/5 backdrop-blur border border-white/10 hover:bg-white/10 transition"
            >
              <div className="mb-3 sm:mb-4">
                <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-green-400 leading-none">
                  {stat.value}
                  {stat.label === 'Success Rate' ? '%' : '+'}
                </p>
              </div>

              <p className="text-xs sm:text-sm md:text-base text-gray-300 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
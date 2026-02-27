'use client'

import { Bug, Droplet, Wind, Zap } from 'lucide-react'
import ServiceCard from '@/components/ServiceCard'

export default function Services() {
  const services = [
    {
      icon: Bug,
      title: 'Termite Control',
      description: 'Protect your property from costly termite damage with our comprehensive termite inspection and treatment services.',
    },
    {
      icon: Droplet,
      title: 'Bed Bug Treatment',
      description: 'Fast and effective bed bug elimination using safe, industry-approved methods. Complete elimination guaranteed.',
    },
    {
      icon: Wind,
      title: 'Mosquito Control',
      description: 'Enjoy your outdoor spaces worry-free with our effective mosquito control and prevention solutions.',
    },
    {
      icon: Zap,
      title: 'Cockroach Control',
      description: 'Professional cockroach extermination and prevention to ensure a clean, pest-free environment.',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950 relative">
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(90deg,_rgba(16,185,129,0.1)_1px,_transparent_1px),linear-gradient(rgba(16,185,129,0.1)_1px,_transparent_1px)] bg-[size:40px_40px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
            Our Premium Services
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Comprehensive pest control solutions tailored to meet your specific needs with cutting-edge technology
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              {...service}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

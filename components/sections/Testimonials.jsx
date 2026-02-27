'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import TestimonialCard from '@/components/TestimonialCard'

export default function Testimonials() {
  const testimonials = [
    {
      name: 'John Smith',
      role: 'Homeowner',
      content: 'PestPro solved our termite problem in just 3 treatments. Their team was professional and the results were outstanding!',
      rating: 5,
    },
    {
      name: 'Sarah Johnson',
      role: 'Restaurant Owner',
      content: 'As a restaurant owner, pest control is critical. PestPro\'s monthly inspections keep our kitchen completely pest-free.',
      rating: 5,
    },
    {
      name: 'Michael Davis',
      role: 'Property Manager',
      content: 'Reliable, professional, and effective. I trust PestPro to handle all pest control for my rental properties.',
      rating: 5,
    },
    {
      name: 'Emily Wilson',
      role: 'Homeowner',
      content: 'Had a bed bug issue and PestPro eliminated it completely. Fast service, great communication, and guaranteed results!',
      rating: 5,
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerSlide = 3

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.ceil(testimonials.length / itemsPerSlide))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.ceil(testimonials.length / itemsPerSlide) - 1 : prev - 1
    )
  }

  const visibleTestimonials = testimonials.slice(
    currentIndex * itemsPerSlide,
    currentIndex * itemsPerSlide + itemsPerSlide
  )

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {visibleTestimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full border-2 border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="text-gray-700 hover:text-green-600" size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="p-3 rounded-full border-2 border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all"
              aria-label="Next testimonials"
            >
              <ChevronRight className="text-gray-700 hover:text-green-600" size={24} />
            </button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {[...Array(Math.ceil(testimonials.length / itemsPerSlide))].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === currentIndex ? 'bg-green-500 w-8' : 'bg-gray-300'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

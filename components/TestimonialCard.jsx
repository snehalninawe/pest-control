'use client'

import { Star } from 'lucide-react'

export default function TestimonialCard({ name, role, content, rating = 5 }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 h-full flex flex-col">
      {/* Stars */}
      <div className="flex space-x-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star
            key={i}
            size={18}
            className="fill-yellow-400 text-yellow-400"
          />
        ))}
      </div>

      {/* Quote */}
      <p className="text-gray-700 text-sm leading-relaxed mb-6 flex-grow">
        "{content}"
      </p>

      {/* Author Info */}
      <div className="border-t border-gray-200 pt-4">
        <p className="font-semibold text-gray-900">{name}</p>
        <p className="text-gray-500 text-sm">{role}</p>
      </div>
    </div>
  )
}

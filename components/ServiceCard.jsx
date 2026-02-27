'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function ServiceCard({ icon: Icon, title, description, href = '/booking' }) {
  return (
    <div className="group h-full bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl border border-slate-700 hover:border-emerald-500/50 shadow-lg hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 overflow-hidden hover:-translate-y-2 backdrop-blur-sm">
      {/* Card Header with Icon */}
      <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center group-hover:from-emerald-500/10 group-hover:to-cyan-500/10 transition-all duration-300 border-b border-slate-700/50">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center transform group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-emerald-500/30 transition-all duration-300">
          <Icon size={40} className="text-slate-950" />
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-100 mb-3">{title}</h3>
        <p className="text-slate-100 text-sm leading-relaxed mb-6">
          {description}
        </p>

        {/* Learn More Button */}
        <Link
          href={href}
          className="inline-flex items-center space-x-2 text-emerald-400 font-semibold hover:text-emerald-300 group/link transition-colors"
        >
          <span>Learn More</span>
          <ArrowRight
            size={18}
            className="transform group-hover/link:translate-x-1 transition-transform"
          />
        </Link>
      </div>
    </div>
  )
}

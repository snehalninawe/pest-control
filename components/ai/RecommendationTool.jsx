'use client'

import { useState } from 'react'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import Button from '@/components/Button'

const recommendations = {
  'cockroach-residential-low': {
    plan: 'Basic Monthly Maintenance',
    cost: '$150/month',
    duration: '3 months',
    steps: [
      'Monthly perimeter treatment',
      'Indoor placement of gel baits',
      'Quarterly inspection visits',
    ],
  },
  'termite-residential-high': {
    plan: 'Emergency Termite Mitigation',
    cost: '$2500 - $5000',
    duration: '6 months',
    steps: [
      'Immediate full property inspection',
      'Barrier treatment (liquid & bait stations)',
      'Monthly monitoring visits',
      'Post-treatment wood repair consultation',
    ],
  },
  'mosquito-commercial-medium': {
    plan: 'Professional Mosquito Control',
    cost: '$300-$500/month',
    duration: 'Seasonal',
    steps: [
      'Initial property assessment',
      'Bi-weekly fogging treatments',
      'Larvae habitat identification',
      'Monthly monitoring reports',
    ],
  },
  'bedbug-residential-high': {
    plan: 'Intensive Bed Bug Treatment',
    cost: '$1500 - $3000',
    duration: '2-3 visits',
    steps: [
      'Heat treatment or chemical spray',
      'Follow-up inspections (1-2 weeks)',
      'Prevention consultation',
      'Documentation for insurance',
    ],
  },
  'default': {
    plan: 'Standard Treatment Package',
    cost: '$400-$800',
    duration: '4-8 weeks',
    steps: [
      'Professional inspection',
      'Treatment application',
      'Follow-up visit',
      'Prevention recommendations',
    ],
  },
}

export default function RecommendationTool() {
  const [formData, setFormData] = useState({
    pest: '',
    property: '',
    severity: '',
  })
  const [result, setResult] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setResult(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.pest || !formData.property || !formData.severity) {
      alert('Please fill in all fields')
      return
    }

    const key = `${formData.pest}-${formData.property}-${formData.severity}`.toLowerCase()
    const recommendation = recommendations[key] || recommendations.default

    setResult(recommendation)
    setSubmitted(true)

    setTimeout(() => {
      setSubmitted(false)
    }, 2000)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Form */}
      <div>
        <form onSubmit={handleSubmit} className="space-y-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-8 rounded-xl border border-slate-700">
          <div>
            <label className="block text-slate-300 font-semibold mb-3">Pest Type</label>
            <select
              name="pest"
              value={formData.pest}
              onChange={handleChange}
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-emerald-500 transition-colors"
            >
              <option value="">Select a pest...</option>
              <option value="cockroach">Cockroaches</option>
              <option value="termite">Termites</option>
              <option value="mosquito">Mosquitoes</option>
              <option value="bedbug">Bed Bugs</option>
              <option value="ant">Ants</option>
              <option value="rodent">Rodents</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-3">Property Type</label>
            <select
              name="property"
              value={formData.property}
              onChange={handleChange}
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-emerald-500 transition-colors"
            >
              <option value="">Select property type...</option>
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="industrial">Industrial</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-3">Severity Level</label>
            <div className="space-y-3">
              {['low', 'medium', 'high'].map((level) => (
                <label key={level} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="severity"
                    value={level}
                    checked={formData.severity === level}
                    onChange={handleChange}
                    className="w-4 h-4 accent-emerald-500"
                  />
                  <span className="text-slate-300 capitalize">{level === 'low' ? 'Low (Minor issues)' : level === 'medium' ? 'Medium (Noticeable infestation)' : 'High (Severe infestation)'}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-slate-950 font-semibold rounded-lg transition-all"
          >
            Get Recommendation
          </button>
        </form>
      </div>

      {/* Results */}
      {result && (
        <div className={`p-8 rounded-xl border border-emerald-500/50 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm ${submitted ? 'animate-fade-in' : ''
          }`}>
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="text-emerald-400 flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="text-2xl font-bold text-slate-100 mb-2">{result.plan}</h3>
                <p className="text-slate-400">Customized solution for your situation</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
                <p className="text-xs text-slate-400 mb-2">Estimated Cost</p>
                <p className="text-xl font-bold text-emerald-400">{result.cost}</p>
              </div>
              <div className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
                <p className="text-xs text-slate-400 mb-2">Duration</p>
                <p className="text-xl font-bold text-cyan-400">{result.duration}</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-100 mb-3 flex items-center gap-2">
                <AlertCircle size={18} className="text-cyan-400" />
                Treatment Plan
              </h4>
              <ul className="space-y-2">
                {result.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-300">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>

            <Link href="/booking">
              <button className="w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-slate-950 font-semibold rounded-lg transition-all">
                Book Service
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

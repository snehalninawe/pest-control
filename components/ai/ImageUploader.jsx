'use client'

import { useState } from 'react'
import { Upload, X } from 'lucide-react'
import Button from '@/components/Button'

const pestDatabase = {
  'termite': {
    name: 'Subterranean Termite',
    riskLevel: 'High',
    description: 'Highly destructive wood-eating insects that form colonies.',
    treatment: 'Professional baiting system + barrier treatment',
    cost: '$500-$1500',
    duration: '3-6 months',
    color: 'bg-red-500/20',
    borderColor: 'border-red-500/50',
  },
  'cockroach': {
    name: 'German Cockroach',
    riskLevel: 'Medium',
    description: 'Common household pest, reproduces quickly, can spread diseases.',
    treatment: 'Gel baits + IGR treatment + sealed environment',
    cost: '$150-$400',
    duration: '2-4 weeks',
    color: 'bg-orange-500/20',
    borderColor: 'border-orange-500/50',
  },
  'mosquito': {
    name: 'Asian Tiger Mosquito',
    riskLevel: 'High',
    description: 'Disease-carrying mosquito active during day, harder to control.',
    treatment: 'Source reduction + professional fogging + barriers',
    cost: '$200-$600',
    duration: 'Monthly treatments',
    color: 'bg-red-500/20',
    borderColor: 'border-red-500/50',
  },
  'bedbug': {
    name: 'Common Bed Bug',
    riskLevel: 'Medium',
    description: 'Parasitic pest that feeds on blood, difficult to eliminate.',
    treatment: 'Heat treatment or targeted pesticide application',
    cost: '$1000-$2500',
    duration: '1-3 visits',
    color: 'bg-red-500/20',
    borderColor: 'border-red-500/50',
  },
  'ant': {
    name: 'Carpenter Ant',
    riskLevel: 'High',
    description: 'Wood-damaging ant that tunnels through structures.',
    treatment: 'Colony elimination + perimeter treatment',
    cost: '$300-$800',
    duration: '4-8 weeks',
    color: 'bg-yellow-500/20',
    borderColor: 'border-yellow-500/50',
  },
}

export default function ImageUploader() {
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => {
      setPreview(reader.result)
      setError('')
      analyzeImage()
    }
    reader.readAsDataURL(file)
  }

  const analyzeImage = () => {
    setLoading(true)
    // Simulate AI analysis
    setTimeout(() => {
      const pestTypes = Object.keys(pestDatabase)
      const randomPest = pestTypes[Math.floor(Math.random() * pestTypes.length)]
      setResult(pestDatabase[randomPest])
      setLoading(false)
    }, 1500)
  }

  const clearImage = () => {
    setPreview(null)
    setResult(null)
    setError('')
  }

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Upload Section */}
      <div className="flex flex-col gap-4">
        <div className="h-64 rounded-xl border-2 border-dashed border-slate-600 hover:border-emerald-500 transition-colors flex items-center justify-center bg-slate-800/30 cursor-pointer group"
          onClick={() => document.getElementById('image-input')?.click()}
        >
          {preview ? (
            <div className="relative w-full h-full">
              <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-lg" />
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  clearImage()
                }}
                className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
              >
                <X size={20} className="text-white" />
              </button>
            </div>
          ) : (
            <div className="text-center">
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3 group-hover:text-emerald-400 transition-colors" />
              <p className="text-slate-300 font-medium">Click to upload</p>
              <p className="text-slate-400 text-sm">or drag and drop</p>
            </div>
          )}
        </div>

        <input
          id="image-input"
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />

        {preview && (
          <button
            onClick={analyzeImage}
            disabled={loading}
            className="w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 disabled:opacity-50 text-slate-950 font-semibold rounded-lg transition-all"
          >
            {loading ? 'Analyzing...' : 'Analyze Pest'}
          </button>
        )}

        {error && (
          <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm">
            {error}
          </div>
        )}
      </div>

      {/* Results Section */}
      {result && (
        <div className={`p-6 rounded-xl border ${result.borderColor} ${result.color} backdrop-blur-sm`}>
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-bold text-slate-100 mb-2">{result.name}</h3>
              <p className="text-slate-300">{result.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                <p className="text-xs text-slate-400 mb-1">Risk Level</p>
                <p className={`font-bold ${
                  result.riskLevel === 'High' ? 'text-red-400' : 'text-yellow-400'
                }`}>
                  {result.riskLevel}
                </p>
              </div>
              <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                <p className="text-xs text-slate-400 mb-1">Estimated Cost</p>
                <p className="font-bold text-cyan-400">{result.cost}</p>
              </div>
            </div>

            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
              <p className="text-xs text-slate-400 mb-2">Recommended Treatment</p>
              <p className="text-slate-100 font-medium">{result.treatment}</p>
            </div>

            <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
              <p className="text-xs text-slate-400 mb-1">Duration</p>
              <p className="font-bold text-slate-100">{result.duration}</p>
            </div>

            <button className="w-full px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-slate-950 font-semibold rounded-lg transition-all">
              Schedule Inspection
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

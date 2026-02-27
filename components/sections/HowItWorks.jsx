'use client'

import { Phone, ClipboardList, Truck, CheckCircle } from 'lucide-react'

export default function HowItWorks() {
  const steps = [
    {
      icon: Phone,
      number: '01',
      title: 'Contact Us',
      description: 'Call us or fill out our online form. We\'re available 24/7 to answer your questions.',
    },
    {
      icon: ClipboardList,
      number: '02',
      title: 'Free Inspection',
      description: 'Our expert arrives for a thorough inspection and provides a detailed treatment plan.',
    },
    {
      icon: Truck,
      number: '03',
      title: 'Treatment',
      description: 'We apply proven, effective treatments using safe methods and quality products.',
    },
    {
      icon: CheckCircle,
      number: '04',
      title: 'Follow-Up',
      description: 'We provide ongoing monitoring and prevention tips to keep pests away for good.',
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our simple, effective process gets your pest problem solved quickly
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-32 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>

          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="relative">
                <div className="bg-white rounded-xl p-8 h-full shadow-md hover:shadow-lg transition-shadow">
                  {/* Number Badge */}
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 text-white rounded-full flex items-center justify-center font-bold shadow-lg">
                      {step.number}
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="mb-6 mt-4 flex justify-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-blue-100 rounded-lg flex items-center justify-center">
                      <Icon className="text-green-600" size={32} />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-center text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-center text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

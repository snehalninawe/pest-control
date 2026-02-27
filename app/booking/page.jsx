'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FormInput from '@/components/FormInput'
import Button from '@/components/Button'
import Link from 'next/link'

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    pestType: '',
    severity: '',
    preferredDate: '',
    preferredTime: '',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const pestTypes = [
    'Termites',
    'Bed Bugs',
    'Mosquitoes',
    'Cockroaches',
    'Ants',
    'Spiders',
    'Rodents',
    'Wildlife',
    'Other',
  ]

  const severityLevels = [
    'Minor - Few pests observed',
    'Moderate - Regular sightings',
    'Severe - Frequent/widespread infestation',
    'Emergency - Urgent attention needed',
  ]

  const timeSlots = [
    '8:00 AM - 10:00 AM',
    '10:00 AM - 12:00 PM',
    '12:00 PM - 2:00 PM',
    '2:00 PM - 4:00 PM',
    '4:00 PM - 6:00 PM',
    '6:00 PM - 8:00 PM',
  ]

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Please enter a valid email'

    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!formData.address.trim()) newErrors.address = 'Address is required'
    if (!formData.pestType) newErrors.pestType = 'Please select a pest type'
    if (!formData.severity) newErrors.severity = 'Please select severity level'
    if (!formData.preferredDate) newErrors.preferredDate = 'Please select a date'
    if (!formData.preferredTime) newErrors.preferredTime = 'Please select a time'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      console.log('Form submitted:', formData)
      setSubmitted(true)
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          address: '',
          pestType: '',
          severity: '',
          preferredDate: '',
          preferredTime: '',
          message: '',
        })
        setSubmitted(false)
      }, 5000)
    }
  }

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20">
        <section className="py-16 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Book Your Service
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Schedule your free pest inspection. Same-day appointments available for emergencies.
            </p>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            {submitted && (
              <div className="mb-8 p-6 bg-green-100 border-2 border-green-500 rounded-lg">
                <h3 className="text-lg font-bold text-green-900 mb-2">
                  ✓ Booking Submitted Successfully!
                </h3>
                <p className="text-green-800">
                  Thank you for booking with PestPro. We'll contact you shortly to confirm your appointment. In the meantime, feel free to call us at +1 (234) 567-890 for any questions.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 md:p-12">
              {/* Personal Information */}
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Your Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <FormInput
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                  placeholder="John Doe"
                  required
                />
                <FormInput
                  label="Email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <FormInput
                  label="Phone Number"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  error={errors.phone}
                  placeholder="(123) 456-7890"
                  required
                />
                <FormInput
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  error={errors.address}
                  placeholder="123 Main St, City, ST 12345"
                  required
                />
              </div>

              {/* Service Details */}
              <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-10">
                Service Details
              </h2>

              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What type of pest are you dealing with? *
                </label>
                <select
                  name="pestType"
                  value={formData.pestType}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 transition-colors ${errors.pestType ? 'border-red-500' : ''
                    }`}
                  required
                >
                  <option value="">Select a pest type...</option>
                  {pestTypes.map(type => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.pestType && (
                  <p className="text-red-500 text-sm mt-1">{errors.pestType}</p>
                )}
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  How severe is the infestation? *
                </label>
                <select
                  name="severity"
                  value={formData.severity}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 transition-colors ${errors.severity ? 'border-red-500' : ''
                    }`}
                  required
                >
                  <option value="">Select severity level...</option>
                  {severityLevels.map(level => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
                {errors.severity && (
                  <p className="text-red-500 text-sm mt-1">{errors.severity}</p>
                )}
              </div>

              {/* Appointment Scheduling */}
              <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-10">
                Schedule Your Appointment
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <FormInput
                  label="Preferred Date"
                  type="date"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  error={errors.preferredDate}
                  required
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Time *
                  </label>
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 transition-colors ${errors.preferredTime ? 'border-red-500' : ''
                      }`}
                    required
                  >
                    <option value="">Select a time slot...</option>
                    {timeSlots.map(slot => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.preferredTime && (
                    <p className="text-red-500 text-sm mt-1">{errors.preferredTime}</p>
                  )}
                </div>
              </div>

              {/* Additional Message */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Details (Optional)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about the problem (pet allergies, specific concerns, etc.)"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 transition-colors h-32 resize-none"
                />
              </div>

              {/* Submit Button */}
              <Button type="submit" size="lg" className="w-full">
                Book Appointment
              </Button>

              <p className="text-center text-gray-600 text-sm mt-6">
                Or call us directly at{' '}
                <a href="tel:+1234567890" className="text-green-600 font-bold hover:underline">
                  +1 (234) 567-890
                </a>{' '}
                for immediate assistance.
              </p>
            </form>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Free Inspection
                </h3>
                <p className="text-gray-600">
                  All first-time customers receive a complimentary pest inspection and treatment plan.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Same-Day Service
                </h3>
                <p className="text-gray-600">
                  Emergency appointments available. We can often arrange service within hours of your call.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Satisfaction Guaranteed
                </h3>
                <p className="text-gray-600">
                  Not satisfied? We'll retreat your space for free within 30 days. No questions asked.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

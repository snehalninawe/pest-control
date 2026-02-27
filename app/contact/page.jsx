'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FormInput from '@/components/FormInput'
import Button from '@/components/Button'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Please enter a valid email'
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'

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
      console.log('Contact form submitted:', formData)
      setSubmitted(true)
      setTimeout(() => {
        setFormData({ name: '', email: '', subject: '', message: '' })
        setSubmitted(false)
      }, 5000)
    }
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      content: '+1 (234) 567-890',
      link: 'tel:+1234567890',
      description: '24/7 Emergency Support',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@greenshield.com',
      link: 'mailto:info@greenshield.com',
      description: 'Response within 24 hours',
    },
    {
      icon: MapPin,
      title: 'Address',
      content: '123 Main Street, City, ST 12345',
      description: 'Visit our office',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      content: 'Mon - Sun: 7:00 AM - 8:00 PM',
      description: '24/7 Emergency Service',
    },
  ]

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Get In Touch
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Have questions? We're here to help. Contact us anytime for pest control assistance.
            </p>
          </div>
        </section>

        {/* Contact Information Cards */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg mb-4">
                      <Icon className="text-white" size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {info.title}
                    </h3>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-green-600 font-semibold hover:text-green-700 text-sm mb-2 block"
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-gray-900 font-semibold text-sm mb-2">
                        {info.content}
                      </p>
                    )}
                    <p className="text-gray-600 text-xs">
                      {info.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Contact Form and Map Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">
                  Send us a Message
                </h2>

                {submitted && (
                  <div className="mb-8 p-6 bg-green-100 border-2 border-green-500 rounded-lg">
                    <h3 className="text-lg font-bold text-green-900 mb-2">
                      ✓ Message Sent Successfully!
                    </h3>
                    <p className="text-green-800">
                      Thank you for contacting GreenShield. We'll get back to you as soon as possible.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <FormInput
                    label="Your Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                    placeholder="John Doe"
                    required
                  />

                  <FormInput
                    label="Email Address"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                    placeholder="john@example.com"
                    required
                  />

                  <FormInput
                    label="Subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    error={errors.subject}
                    placeholder="How can we help?"
                    required
                  />

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us more about your inquiry..."
                      className={`w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 transition-colors h-32 resize-none ${errors.message ? 'border-red-500' : ''
                        }`}
                      required
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                    )}
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Send Message
                  </Button>
                </form>

                <p className="text-gray-600 text-sm mt-8">
                  <MessageCircle className="inline mr-2" size={18} />
                  For urgent matters, please call us directly at{' '}
                  <a href="tel:+1234567890" className="text-green-600 font-bold">
                    +1 (234) 567-890
                  </a>
                </p>
              </div>

              {/* Map Placeholder */}
              <div className="flex flex-col justify-center items-center">

                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="font-bold text-gray-900 mb-4">
                    Service Area
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    We serve the entire metropolitan area including:
                  </p>
                  <ul className="text-gray-600 text-sm space-y-2">
                    <li>✓ Downtown & Business District</li>
                    <li>✓ Residential Areas</li>
                    <li>✓ Suburbs & Surrounding Cities</li>
                    <li>✓ Commercial Properties</li>
                    <li>✓ Industrial Facilities</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Quick Answers
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  What if I have an emergency?
                </h3>
                <p className="text-gray-600 text-sm">
                  Call us immediately at +1 (234) 567-890. We provide 24/7 emergency pest control services.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  How do I know if GreenShield serves my area?
                </h3>
                <p className="text-gray-600 text-sm">
                  Contact us with your address and we'll confirm service availability immediately.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  What payment methods do you accept?
                </h3>
                <p className="text-gray-600 text-sm">
                  We accept cash, check, credit cards, and all major payment methods. Financing options available.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  How can I track my scheduled appointment?
                </h3>
                <p className="text-gray-600 text-sm">
                  You'll receive confirmation and updates via email and SMS. Our team will call 30 minutes before arrival.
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

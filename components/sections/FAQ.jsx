'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'How quickly can you respond to a pest emergency?',
      answer: 'We offer 24/7 emergency services with a guaranteed response time of 2 hours. Call us immediately for urgent pest problems.',
    },
    {
      question: 'Are your treatments safe for pets and children?',
      answer: 'Yes! We use eco-friendly, safe treatments that are approved for use around pets and children. We always inform you of any precautions needed.',
    },
    {
      question: 'Do you offer a guarantee on your services?',
      answer: 'Absolutely. We guarantee 100% satisfaction on all our pest control services. If the pest problem returns within 30 days, we\'ll treat it again for free.',
    },
    {
      question: 'How often should I schedule pest control treatments?',
      answer: 'It depends on your situation. Most homes benefit from quarterly treatments, while commercial properties may need monthly services. We\'ll recommend a schedule during your free inspection.',
    },
    {
      question: 'What areas do you service?',
      answer: 'We proudly serve the entire metropolitan area and surrounding regions. Call us to confirm service in your specific location.',
    },
    {
      question: 'Do you require a long-term contract?',
      answer: 'No contracts required! You can start with a one-time treatment or a monthly service plan. You\'re free to cancel anytime.',
    },
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Find answers to common questions about our services
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                aria-expanded={openIndex === index}
              >
                <h3 className="font-semibold text-gray-900 text-left">
                  {faq.question}
                </h3>
                <ChevronDown
                  size={20}
                  className={`text-green-600 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
                  <p className="text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still Have Questions */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <a
            href="tel:+1234567890"
            className="inline-block px-8 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg transition-shadow"
          >
            Contact Us Today
          </a>
        </div>
      </div>
    </section>
  )
}

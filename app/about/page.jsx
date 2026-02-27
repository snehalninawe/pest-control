'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Button from '@/components/Button'
import Link from 'next/link'
import { Award, Users, Target, Heart } from 'lucide-react'
import pest from '../../public/pest.jpg'

export default function AboutPage() {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in every service we provide and in every interaction with our customers.',
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'Your satisfaction and peace of mind are at the center of everything we do.',
    },
    {
      icon: Target,
      title: 'Reliability',
      description: 'We show up when we say we will and deliver results you can count on.',
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'We believe in honest communication and transparent pricing with no hidden fees.',
    },
  ]

  const teamMembers = [
    {
      name: 'John Richardson',
      role: 'Owner & Founder',
      bio: '20+ years of pest control experience. Certified Master Pest Control Operator.',
    },
    {
      name: 'Sarah Miller',
      role: 'General Manager',
      bio: 'Expert in commercial pest management. Ensures every customer receives top-tier service.',
    },
    {
      name: 'Mike Johnson',
      role: 'Lead Technician',
      bio: 'Highly skilled in residential and commercial treatments. Customer service champion.',
    },
    {
      name: 'Emily Chen',
      role: 'Service Coordinator',
      bio: 'Dedicated to scheduling and customer support. Available 24/7 for emergencies.',
    },
  ]

  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About GreenShield
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Trusted pest control solutions for over 15 years
            </p>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-xl h-96 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <img src={pest.src} alt="" className="rounded-xl object-cover" width={800} height={600} />
                </div>
              </div>
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Our Story
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  GreenShield was founded in 2009 by John Richardson, a pest control professional with a passion for solving pest problems effectively and safely. What started as a one-person operation has grown into a trusted, full-service pest control company serving thousands of satisfied customers.
                </p>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Over the years, we've built our reputation on reliability, expertise, and genuine care for our customers. We're not just about eliminating pests—we're about providing peace of mind and protecting what matters most to you.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Today, our team of certified professionals is dedicated to delivering exceptional pest control services across the entire metropolitan area and beyond.
                </p>
              </div>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              <div className="bg-gray-50 p-12 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Our Mission
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  To provide professional, eco-friendly pest control solutions that protect homes and businesses while maintaining the highest standards of customer service and environmental responsibility.
                </p>
              </div>
              <div className="bg-gray-50 p-12 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Our Vision
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  To be the most trusted and respected pest control company in the region, known for our commitment to excellence, innovation, and customer satisfaction.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Our Core Values
              </h2>
              <p className="text-xl text-gray-600">
                These principles guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <div key={index} className="bg-white p-8 rounded-xl shadow-md text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="text-white" size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>



        {/* Achievements */}
        <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Our Achievements
              </h2>
              <p className="text-xl text-gray-600">
                Recognized for our commitment to excellence
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-md text-center">
                <p className="text-4xl font-bold text-green-600 mb-2">15+</p>
                <p className="text-gray-900 font-semibold">Years in Business</p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-md text-center">
                <p className="text-4xl font-bold text-green-600 mb-2">500+</p>
                <p className="text-gray-900 font-semibold">Happy Customers</p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-md text-center">
                <p className="text-4xl font-bold text-green-600 mb-2">99%</p>
                <p className="text-gray-900 font-semibold">Success Rate</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-green-500 to-blue-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Experience PestPro Difference
            </h2>
            <p className="text-xl mb-8">
              Contact us today and see why thousands of customers trust GreenShield.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking">
                <Button variant="secondary" size="lg">
                  Schedule Service
                </Button>
              </Link>
              <a href="tel:+1234567890">
                <Button size="lg" className="bg-white text-blue-600">
                  Call Now
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

'use client'

import { Bug, Droplet, Wind, Zap, Users, Home, Building2, Leaf } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ServiceCard from '@/components/ServiceCard'
import Button from '@/components/Button'
import Link from 'next/link'
import services from '../../public/services.avif'

export default function ServicesPage() {
  const mainServices = [
    {
      icon: Bug,
      title: 'Termite Control',
      description: 'Professional termite inspection and treatment to protect your property from costly damage. We use proven methods to eliminate termites and prevent future infestations.',
    },
    {
      icon: Droplet,
      title: 'Bed Bug Treatment',
      description: 'Fast and effective bed bug elimination using safe, industry-approved methods. Our comprehensive treatment ensures complete elimination with follow-up inspections.',
    },
    {
      icon: Wind,
      title: 'Mosquito Control',
      description: 'Enjoy your outdoor spaces worry-free with our effective mosquito control and prevention solutions. Seasonal and year-round programs available.',
    },
    {
      icon: Zap,
      title: 'Cockroach Control',
      description: 'Professional cockroach extermination and prevention to ensure a clean, pest-free environment. We use targeted treatments for maximum effectiveness.',
    },
    {
      icon: Users,
      title: 'General Pest Control',
      description: 'Comprehensive pest management services for common household pests including ants, spiders, and other insects. Customized treatment plans for your needs.',
    },
    {
      icon: Leaf,
      title: 'Wildlife Removal',
      description: 'Humane removal and relocation of wildlife such as raccoons, squirrels, and birds. We also provide prevention and exclusion services.',
    },
    {
      icon: Home,
      title: 'Residential Services',
      description: 'Specialized pest control solutions for homes and apartments. We protect your family and pets with safe, effective treatments.',
    },
    {
      icon: Building2,
      title: 'Commercial Services',
      description: 'Comprehensive pest management for businesses, restaurants, and facilities. Regular inspections and preventive treatments to maintain a pest-free environment.',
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
              Our Pest Control Services
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              Comprehensive pest management solutions for every situation. From residential homes to commercial properties, we've got you covered.
            </p>
            <Link href="/booking">
              <Button size="lg">Schedule Service</Button>
            </Link>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mainServices.map((service, index) => (
                <ServiceCard key={index} {...service} />
              ))}
            </div>
          </div>
        </section>

        {/* Service Details */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Customized Treatment Plans
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Every pest problem is unique, which is why we create customized treatment plans tailored to your specific situation. Our certified professionals assess your property and develop a strategy that works best for you.
                </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  We offer both one-time treatments and ongoing maintenance programs. Whether you need seasonal services or year-round protection, we have a solution that fits your needs and budget.
                </p>
                <Link href="/booking">
                  <Button>Get Your Custom Plan</Button>
                </Link>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-xl h-96 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <img src={services.src} alt="" className='rounded-xl' />
                </div>
              </div>
            </div>

            {/* Service Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-50 p-8 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Professional Expertise
                </h3>
                <p className="text-gray-600">
                  Our team consists of licensed and certified pest control professionals with years of experience.
                </p>
              </div>
              <div className="bg-gray-50 p-8 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Safe & Eco-Friendly
                </h3>
                <p className="text-gray-600">
                  We use environmentally friendly treatments that protect your family, pets, and the planet.
                </p>
              </div>
              <div className="bg-gray-50 p-8 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Satisfaction Guarantee
                </h3>
                <p className="text-gray-600">
                  We stand behind our work with a 100% satisfaction guarantee and free follow-up treatments within 30 days.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-green-500 to-blue-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Solve Your Pest Problem?
            </h2>
            <p className="text-xl mb-8">
              Schedule your free inspection today and take the first step toward a pest-free environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking">
                <Button variant="secondary" size="lg">
                  Book Free Inspection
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

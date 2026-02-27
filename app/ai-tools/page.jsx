'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Zap, MessageSquare, Lightbulb } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import WhatsAppButton from '@/components/WhatsAppButton'
import AIChat from '@/components/ai/AIChat'
import ImageUploader from '@/components/ai/ImageUploader'
import RecommendationTool from '@/components/ai/RecommendationTool'

export default function AIToolsPage() {
  const [activeTab, setActiveTab] = useState('identifier')

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-foreground flex items-center pt-20 relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse animation-delay-2000"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
            <div className="text-center max-w-4xl mx-auto mb-16 mt-8">

              <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-teal-400">
                  AI-Powered Pest Solutions
                </span>
              </h1>

              <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
                Leverage cutting-edge AI technology to identify pests, get instant answers, and receive personalized treatment recommendations.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {[
                {
                  id: 'identifier',
                  icon: Zap,
                  title: 'Pest Identifier',
                  description: 'Upload an image to instantly identify pests and get treatment recommendations.',
                },
                {
                  id: 'chat',
                  icon: MessageSquare,
                  title: 'AI Chat Assistant',
                  description: 'Get instant answers to your pest-related questions 24/7.',
                },
                {
                  id: 'recommendation',
                  icon: Lightbulb,
                  title: 'Smart Recommendations',
                  description: 'Get personalized treatment plans based on your specific situation.',
                },
              ].map((feature) => {
                const Icon = feature.icon
                return (
                  <button
                    key={feature.id}
                    onClick={() => setActiveTab(feature.id)}
                    className={`p-6 rounded-xl border transition-all duration-300 text-left ${activeTab === feature.id
                      ? 'bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border-emerald-500 shadow-lg shadow-emerald-500/20'
                      : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                      }`}
                  >
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${activeTab === feature.id
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500'
                      : 'bg-slate-700'
                      }`}>
                      <Icon size={24} className={activeTab === feature.id ? 'text-slate-950' : 'text-slate-300'} />
                    </div>
                    <h3 className="font-semibold text-slate-100 mb-2">{feature.title}</h3>
                    <p className="text-slate-400 text-sm">{feature.description}</p>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        {/* Tools Section */}
        <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {activeTab === 'identifier' && (
              <div className="animate-fade-in">
                <div className="mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">Pest Identifier</h2>
                  <p className="text-lg text-slate-400">
                    Unsure what pest you're dealing with? Upload a photo and our AI will identify it instantly.
                  </p>
                </div>
                <ImageUploader />
              </div>
            )}

            {activeTab === 'chat' && (
              <div className="animate-fade-in">
                <div className="mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">Ask Our AI Assistant</h2>
                  <p className="text-lg text-slate-400">
                    Have questions about pests or treatments? Our AI assistant is here to help 24/7.
                  </p>
                </div>
                <div className="max-w-3xl">
                  <AIChat />
                </div>
              </div>
            )}

            {activeTab === 'recommendation' && (
              <div className="animate-fade-in">
                <div className="mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">Smart Recommendations</h2>
                  <p className="text-lg text-slate-400">
                    Get a personalized treatment plan tailored to your specific pest problem and property.
                  </p>
                </div>
                <RecommendationTool />
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-slate-900 to-slate-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-slate-100 mb-4">Ready to Take Action?</h2>
            <p className="text-lg text-slate-400 mb-8">
              Our AI tools are a starting point. For professional service, book a consultation with our experts today.
            </p>
            <Link href="/booking">
              <button className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-slate-950 font-semibold rounded-lg transition-all">
                Book Consultation
              </button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
      <WhatsAppButton />
    </>
  )
}

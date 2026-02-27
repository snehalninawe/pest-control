'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, MessageCircle } from 'lucide-react'
import Button from '@/components/Button'

const pestQuestions = [
  'How to remove termites?',
  'Is cockroach treatment safe for pets?',
  'What causes bed bugs?',
  'How do I prevent mosquitoes?',
]

export default function AIChat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Hello! I\'m your pest control AI assistant. Ask me anything about pests and treatments.',
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = async (text = input) => {
    if (!text.trim()) return

    const userMessage = {
      id: Date.now(),
      text: text,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    // Simulate AI typing
    setTimeout(() => {
      const botResponses = {
        termite: 'Termites can be treated with baiting systems, liquid barriers, or heat treatment. I recommend scheduling a professional inspection first.',
        cockroach: 'Modern cockroach treatments are pet-safe when applied correctly. We use eco-friendly options and ensure proper ventilation.',
        bedbug: 'Bed bugs are often brought in through luggage or secondhand furniture. Professional heat treatment is the most effective solution.',
        mosquito: 'Prevent mosquitoes by eliminating standing water, using screens, and applying natural repellents. We also offer professional mosquito control services.',
        default: 'Great question! I\'d recommend scheduling a consultation with our experts to provide a personalized treatment plan for your situation.',
      }

      let response = botResponses.default

      if (text.toLowerCase().includes('termite')) response = botResponses.termite
      else if (text.toLowerCase().includes('cockroach')) response = botResponses.cockroach
      else if (text.toLowerCase().includes('bed')) response = botResponses.bedbug
      else if (text.toLowerCase().includes('mosquito')) response = botResponses.mosquito

      const botMessage = {
        id: Date.now() + 1,
        text: response,
        sender: 'bot',
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
      setLoading(false)
    }, 800)
  }

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl border border-slate-700 overflow-hidden">
      {/* Header */}
      <div className="p-6 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border-b border-slate-700 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center">
            <MessageCircle size={20} className="text-slate-950" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-100">Pest AI Assistant</h3>
            <p className="text-xs text-slate-400">Always available</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                message.sender === 'user'
                  ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-slate-950 font-medium'
                  : 'bg-slate-800 text-slate-100 border border-slate-700'
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 text-slate-100 border border-slate-700 px-4 py-3 rounded-lg">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce animation-delay-2000"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce animation-delay-4000"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Questions */}
      {messages.length === 1 && (
        <div className="px-6 pb-4">
          <p className="text-xs text-slate-400 mb-3">Quick questions:</p>
          <div className="grid grid-cols-2 gap-2">
            {pestQuestions.map((question, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(question)}
                className="text-xs p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors text-left"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask about pests..."
            className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-slate-100 placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-colors"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={loading || !input.trim()}
            className="p-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 disabled:opacity-50 rounded-lg transition-all"
          >
            <Send size={20} className="text-slate-950" />
          </button>
        </div>
      </div>
    </div>
  )
}

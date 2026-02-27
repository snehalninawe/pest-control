'use client'

import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  const phoneNumber = '1234567890'
  const message = 'Hello, I need pest control services'
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 left-8 z-40 p-4 bg-green-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:bg-green-600 animate-fade-in"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle size={24} />
      <span className="sr-only">WhatsApp Chat</span>
    </a>
  )
}

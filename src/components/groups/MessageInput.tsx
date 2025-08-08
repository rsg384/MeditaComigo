'use client'

import { useState } from 'react'
import { Send, Smile, Paperclip } from 'lucide-react'

interface MessageInputProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  placeholder?: string
}

export default function MessageInput({ 
  value, 
  onChange, 
  onSend, 
  placeholder = "Compartilhe sua reflexão..." 
}: MessageInputProps) {
  const [isFocused, setIsFocused] = useState(false)

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onSend()
    }
  }

  const handleSend = () => {
    if (value.trim()) {
      onSend()
    }
  }

  return (
    <div className="p-4 border-t border-gray-100 bg-white">
      <div className="flex items-center space-x-3">
        {/* Emoji button */}
        <button className="p-2 text-soft-brown hover:text-deep-brown transition-colors">
          <Smile className="w-5 h-5" />
        </button>
        
        {/* Message input */}
        <div className="flex-1 relative">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyPress={handleKeyPress}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className="w-full resize-none pr-16 py-3 px-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-all duration-200"
            rows={1}
            style={{
              minHeight: '44px',
              maxHeight: '120px'
            }}
          />
          
          {/* Send button */}
          <button
            onClick={handleSend}
            disabled={!value.trim()}
            className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-full transition-all duration-200 ${
              value.trim() 
                ? 'bg-sage-500 text-white hover:bg-sage-600 shadow-md' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
} 
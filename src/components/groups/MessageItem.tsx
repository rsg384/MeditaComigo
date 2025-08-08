'use client'

import { motion } from 'framer-motion'
import { Heart, Clock } from 'lucide-react'
import { GroupComment } from '@/lib/groupTypes'

interface MessageItemProps {
  message: GroupComment
  onLike: (messageId: string) => void
  showDate?: boolean
}

export default function MessageItem({ message, onLike, showDate = false }: MessageItemProps) {
  const currentUserId = '00000000-0000-0000-0000-000000000001' // UUID temporário
  const isOwn = message.userId === currentUserId
  
  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  return (
    <div className="relative">
      {/* Date separator - moved outside the message bubble */}
      {showDate && (
        <div className="flex justify-center mb-4">
          <span className="text-xs text-soft-brown bg-warm-beige px-3 py-1 rounded-full shadow-sm">
            {formatDate(message.createdAt)}
          </span>
        </div>
      )}
      
      <motion.div
        className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className={`max-w-xs lg:max-w-md ${
          isOwn 
            ? 'bg-sage-500 text-white' 
            : 'bg-white text-deep-brown'
        } rounded-lg p-3 shadow-sm relative group`}>
          
          {/* Author name for other users */}
          {!isOwn && (
            <p className="text-xs font-medium mb-1 opacity-80">
              {message.user?.name || 'Usuário'}
            </p>
          )}
          
          {/* Message content */}
          <p className="text-sm leading-relaxed">{message.content}</p>
          
          {/* Message footer with time and likes */}
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center space-x-2">
              <span className={`text-xs ${
                isOwn ? 'opacity-80' : 'text-soft-brown'
              }`}>
                {formatTime(message.createdAt)}
              </span>
              
              {/* Like button */}
              <button
                onClick={() => onLike(message.id)}
                className={`p-1 rounded-full transition-colors ${
                  message.isLiked 
                    ? 'text-red-500' 
                    : isOwn 
                      ? 'text-white/60 hover:text-white/80' 
                      : 'text-gray-400 hover:text-sage-600'
                }`}
              >
                <Heart className={`w-3 h-3 ${message.isLiked ? 'fill-current' : ''}`} />
              </button>
            </div>
            
            {/* Like count */}
            {(message.likesCount || 0) > 0 && (
              <span className={`text-xs ${
                isOwn ? 'opacity-80' : 'text-soft-brown'
              }`}>
                {message.likesCount}
              </span>
            )}
          </div>
          
          {/* Like text */}
          {(message.likesCount || 0) > 0 && (
            <p className={`text-xs mt-1 ${
              isOwn ? 'opacity-80' : 'text-soft-brown'
            }`}>
              {message.likesCount === 1 ? '1 curtida' : `${message.likesCount} curtidas`}
            </p>
          )}
        </div>
      </motion.div>
    </div>
  )
} 
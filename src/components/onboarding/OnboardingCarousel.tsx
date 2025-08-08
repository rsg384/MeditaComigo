'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, Heart, Users, BookOpen, Sparkles } from 'lucide-react'

interface OnboardingCarouselProps {
  onComplete: () => void
  onSkip: () => void
}

const slides = [
  {
    id: 1,
    icon: Heart,
    title: 'Conecte-se Espiritualmente',
            description: 'Forme grupos privados com amigos e família para meditar',
    color: 'bg-sage-100',
    iconColor: 'text-sage-600'
  },
  {
    id: 2,
    icon: BookOpen,
    title: 'Reflexões Diárias',
    description: 'Receba conteúdo espiritual diário com reflexões e perguntas para aprofundar sua fé.',
    color: 'bg-accent-gold/10',
    iconColor: 'text-accent-gold'
  },
  {
    id: 3,
    icon: Users,
    title: 'Comunidade Ativa',
    description: 'Compartilhe suas reflexões e inspire-se com as experiências dos outros membros.',
    color: 'bg-accent-purple/10',
    iconColor: 'text-accent-purple'
  },
  {
    id: 4,
    icon: Sparkles,
    title: 'Cresça em Fé',
    description: 'Acompanhe seu progresso espiritual e celebre marcos importantes em sua jornada.',
    color: 'bg-accent-blue/10',
    iconColor: 'text-accent-blue'
  }
]

export default function OnboardingCarousel({ onComplete, onSkip }: OnboardingCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      onComplete()
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-warm-beige to-cream flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-6">
        <button
          onClick={onSkip}
          className="text-soft-brown hover:text-deep-brown transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        <div className="flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide 
                  ? 'bg-sage-500 w-6' 
                  : 'bg-sage-200'
              }`}
            />
          ))}
        </div>
        <div className="w-6" /> {/* Spacer */}
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="text-center max-w-md"
          >
            <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-8 ${slides[currentSlide].color}`}>
              {(() => {
                const IconComponent = slides[currentSlide].icon;
                return <IconComponent className={`w-12 h-12 ${slides[currentSlide].iconColor}`} />;
              })()}
            </div>
            
            <h2 className="text-2xl font-bold text-deep-brown mb-4">
              {slides[currentSlide].title}
            </h2>
            
            <p className="text-soft-brown leading-relaxed mb-8">
              {slides[currentSlide].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="p-6">
        <div className="flex justify-between items-center">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`p-3 rounded-full transition-all ${
              currentSlide === 0
                ? 'text-sage-200 cursor-not-allowed'
                : 'text-sage-600 hover:bg-sage-100'
            }`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="btn-primary"
          >
            {currentSlide === slides.length - 1 ? 'Começar' : 'Próximo'}
          </button>
        </div>
      </div>
    </div>
  )
} 
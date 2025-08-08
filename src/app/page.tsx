'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Users, BookOpen, Sparkles } from 'lucide-react'
import AuthForm from '@/components/auth/AuthForm'
import OnboardingCarousel from '@/components/onboarding/OnboardingCarousel'

export default function HomePage() {
  const [showAuth, setShowAuth] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(true)

  const handleGetStarted = () => {
    setShowOnboarding(false)
    setShowAuth(true)
  }

  const handleSkipOnboarding = () => {
    setShowOnboarding(false)
    setShowAuth(true)
  }

  if (showOnboarding) {
    return (
      <OnboardingCarousel 
        onComplete={handleGetStarted}
        onSkip={handleSkipOnboarding}
      />
    )
  }

  if (showAuth) {
    return <AuthForm />
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-warm-beige to-cream">
      {/* Hero Section */}
      <motion.div 
        className="text-center max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Logo */}
        <motion.div 
          className="mb-8"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="w-24 h-24 mx-auto bg-gradient-primary rounded-full flex items-center justify-center shadow-large">
            <Heart className="w-12 h-12 text-white" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1 
          className="text-4xl md:text-5xl font-bold text-deep-brown mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          MeditaComigo
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          className="text-xl text-soft-brown mb-8 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Medite junto, cresça em comunidade
        </motion.p>

        {/* Features */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-sage-100 rounded-full flex items-center justify-center mb-4">
              <Users className="w-8 h-8 text-sage-600" />
            </div>
            <h3 className="font-semibold text-deep-brown mb-2">Grupos Privados</h3>
            <p className="text-sm text-soft-brown">Conecte-se com amigos e família</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-sage-100 rounded-full flex items-center justify-center mb-4">
              <BookOpen className="w-8 h-8 text-sage-600" />
            </div>
            <h3 className="font-semibold text-deep-brown mb-2">Reflexões Diárias</h3>
            <p className="text-sm text-soft-brown">Evangelho e conteúdo espiritual</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-sage-100 rounded-full flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 text-sage-600" />
            </div>
            <h3 className="font-semibold text-deep-brown mb-2">Crescimento</h3>
            <p className="text-sm text-soft-brown">Jornada espiritual em comunidade</p>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          onClick={handleGetStarted}
          className="btn-primary text-lg px-8 py-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Começar Jornada
        </motion.button>

        {/* Footer */}
        <motion.p 
          className="text-sm text-soft-brown mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Gratuito • Sem anúncios • Privado
        </motion.p>
      </motion.div>
    </div>
  )
} 
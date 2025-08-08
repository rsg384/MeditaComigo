import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Crown, CheckCircle, XCircle } from 'lucide-react'
import { checkPremiumAccess } from '@/lib/supabase'

interface PremiumStatusProps {
  userId: string
  className?: string
}

export default function PremiumStatus({ userId, className = '' }: PremiumStatusProps) {
  const [hasAccess, setHasAccess] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAccess = async () => {
      try {
        const { hasAccess } = await checkPremiumAccess(userId)
        setHasAccess(hasAccess)
      } catch (error) {
        console.error('Erro ao verificar acesso premium:', error)
        setHasAccess(false)
      } finally {
        setLoading(false)
      }
    }

    checkAccess()
  }, [userId])

  if (loading) {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <div className="w-4 h-4 border-2 border-gray-300 border-t-accent-gold rounded-full animate-spin"></div>
        <span className="text-sm text-soft-brown">Verificando...</span>
      </div>
    )
  }

  return (
    <motion.div
      className={`flex items-center space-x-2 ${className}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {hasAccess ? (
        <>
          <CheckCircle className="w-4 h-4 text-green-600" />
          <span className="text-sm text-green-600 font-medium">Premium Ativo</span>
        </>
      ) : (
        <>
          <XCircle className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-500">Acesso Básico</span>
        </>
      )}
    </motion.div>
  )
} 
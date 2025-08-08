'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  UserPlus, 
  Copy, 
  Check,
  AlertCircle,
  Users,
  Lock,
  Globe
} from 'lucide-react'
import { toast } from 'sonner'

interface JoinGroupModalProps {
  isOpen: boolean
  onClose: () => void
  onGroupJoined: (group: any) => void
}

export default function JoinGroupModal({ isOpen, onClose, onGroupJoined }: JoinGroupModalProps) {
  const [inviteCode, setInviteCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleJoinGroup = async () => {
    if (!inviteCode.trim()) {
      toast.error('Digite o código de convite')
      return
    }

    setIsLoading(true)

    // Simular verificação do código
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Mock de grupo encontrado
    const mockGroup = {
      id: 'joined-group',
      name: 'Grupo de Oração Comunitária',
      description: 'Grupo para orações e reflexões em comunidade',
      memberCount: 15,
      lastActivity: 'há 30 minutos',
      unreadCount: 3,
      isPrivate: true,
      isAdmin: false,
      category: 'oracao',
      createdAt: '2024-01-10'
    }

    onGroupJoined(mockGroup)
    toast.success('Você entrou no grupo com sucesso!')
    onClose()
    setInviteCode('')
    setIsLoading(false)
  }

  const handleCopyInviteCode = () => {
    const myInviteCode = 'MC123456'
    navigator.clipboard.writeText(myInviteCode)
    toast.success('Código de convite copiado!')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-2xl w-full max-w-md"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-deep-brown">
                  Entrar em Grupo
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-deep-brown mb-2">
                  Código de Convite
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={inviteCode}
                    onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                    className="input w-full pr-12"
                    placeholder="Ex: MC123456"
                    maxLength={8}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <UserPlus className="w-5 h-5 text-sage-400" />
                  </div>
                </div>
                <p className="text-xs text-soft-brown mt-2">
                  Digite o código de convite fornecido pelo administrador do grupo
                </p>
              </div>

              {/* My Invite Code */}
              <div className="bg-sage-50 rounded-lg p-4">
                <h3 className="font-semibold text-deep-brown mb-2">Meu Código de Convite</h3>
                <div className="flex items-center space-x-2">
                  <code className="bg-white px-3 py-2 rounded font-mono text-sage-700 flex-1">
                    MC123456
                  </code>
                  <button
                    onClick={handleCopyInviteCode}
                    className="p-2 text-sage-600 hover:text-sage-700 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-soft-brown mt-2">
                  Compartilhe este código para convidar amigos
                </p>
              </div>

              {/* Info */}
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertCircle className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-deep-brown">Como funciona</span>
                </div>
                <div className="space-y-2 text-xs text-soft-brown">
                  <div className="flex items-center space-x-2">
                    <Users className="w-3 h-3" />
                    <span>Grupos privados requerem código de convite</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Globe className="w-3 h-3" />
                    <span>Grupos públicos podem ser encontrados na busca</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Lock className="w-3 h-3" />
                    <span>Apenas administradores podem convidar novos membros</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={onClose}
                  className="btn-secondary flex-1"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleJoinGroup}
                  disabled={!inviteCode.trim() || isLoading}
                  className="btn-primary flex-1 flex items-center justify-center"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4 mr-2" />
                      Entrar no Grupo
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
} 
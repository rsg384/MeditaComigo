'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  Settings, 
  Users, 
  Lock, 
  Globe, 
  Trash2, 
  Edit,
  Copy,
  Share,
  AlertTriangle,
  Crown,
  BookOpen,
  Heart,
  Star,
  ExternalLink
} from 'lucide-react'
import { toast } from 'sonner'

const categoryIcons = {
  evangelho: BookOpen,
  oracao: Heart,
  santos: Star,
  espiritualidade: Crown
}

interface GroupSettingsModalProps {
  isOpen: boolean
  onClose: () => void
  group: any
  onGroupUpdated: (group: any) => void
  onGroupDeleted: (groupId: string) => void
  onLeaveGroup: (groupId: string) => void
}

export default function GroupSettingsModal({ 
  isOpen, 
  onClose, 
  group, 
  onGroupUpdated, 
  onGroupDeleted,
  onLeaveGroup
}: GroupSettingsModalProps) {
  const [activeTab, setActiveTab] = useState('general')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleTogglePrivacy = () => {
    const updatedGroup = {
      ...group,
      isPrivate: !group.isPrivate
    }
    onGroupUpdated(updatedGroup)
    toast.success(`Grupo agora é ${updatedGroup.isPrivate ? 'privado' : 'público'}`)
  }

  const handleCopyInviteCode = () => {
    const inviteCode = `MC${group.id}`
    navigator.clipboard.writeText(inviteCode)
    toast.success('Código de convite copiado!')
  }

  const handleShareGroup = () => {
    const shareText = `Entre no grupo "${group.name}" no MeditaComigo usando o código: MC${group.id}`
    navigator.share?.({
      title: 'Convite para Grupo',
      text: shareText,
      url: `https://meditacomigo.app/join/${group.id}`
    }).catch(() => {
      navigator.clipboard.writeText(shareText)
      toast.success('Link do grupo copiado!')
    })
  }

  const handleDeleteGroup = () => {
    onGroupDeleted(group.id)
    toast.success('Grupo deletado com sucesso')
    onClose()
  }

  const handleLeaveGroup = () => {
    onLeaveGroup(group.id)
    onClose()
  }

  const getCategoryIcon = (categoryId: string) => {
    const IconComponent = categoryIcons[categoryId as keyof typeof categoryIcons] || BookOpen
    return <IconComponent className="w-4 h-4" />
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
            className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-deep-brown">
                    Configurações do Grupo
                  </h2>
                  <p className="text-sm text-soft-brown">{group.name}</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-100">
              <button
                onClick={() => setActiveTab('general')}
                className={`flex-1 py-3 text-sm font-medium transition-colors ${
                  activeTab === 'general' 
                    ? 'text-sage-600 border-b-2 border-sage-600' 
                    : 'text-soft-brown hover:text-deep-brown'
                }`}
              >
                Geral
              </button>
              <button
                onClick={() => setActiveTab('members')}
                className={`flex-1 py-3 text-sm font-medium transition-colors ${
                  activeTab === 'members' 
                    ? 'text-sage-600 border-b-2 border-sage-600' 
                    : 'text-soft-brown hover:text-deep-brown'
                }`}
              >
                Membros
              </button>
              <button
                onClick={() => setActiveTab('categories')}
                className={`flex-1 py-3 text-sm font-medium transition-colors ${
                  activeTab === 'categories' 
                    ? 'text-sage-600 border-b-2 border-sage-600' 
                    : 'text-soft-brown hover:text-deep-brown'
                }`}
              >
                Categorias
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {activeTab === 'general' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-deep-brown mb-2">
                      Nome do Grupo
                    </label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={group.name}
                        className="input flex-1"
                        readOnly
                      />
                      <button className="p-2 text-sage-600 hover:text-sage-700 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-deep-brown mb-2">
                      Descrição
                    </label>
                    <textarea
                      value={group.description}
                      className="input w-full resize-none"
                      rows={3}
                      readOnly
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-deep-brown mb-2">
                      Privacidade
                    </label>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        {group.isPrivate ? (
                          <Lock className="w-4 h-4 text-sage-600" />
                        ) : (
                          <Globe className="w-4 h-4 text-sage-600" />
                        )}
                        <span className="text-sm text-deep-brown">
                          {group.isPrivate ? 'Grupo Privado' : 'Grupo Público'}
                        </span>
                      </div>
                      <button
                        onClick={handleTogglePrivacy}
                        className="text-xs bg-sage-100 text-sage-700 px-3 py-1 rounded-full hover:bg-sage-200 transition-colors"
                      >
                        Alterar
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={handleCopyInviteCode}
                      className="flex items-center space-x-3 w-full text-left hover:bg-sage-50 p-3 rounded-lg transition-colors"
                    >
                      <Copy className="w-5 h-5 text-sage-500" />
                      <div>
                        <h3 className="font-semibold text-deep-brown">Copiar Código de Convite</h3>
                        <p className="text-xs text-soft-brown">Compartilhe o código para convidar amigos</p>
                      </div>
                    </button>

                    <button
                      onClick={handleShareGroup}
                      className="flex items-center space-x-3 w-full text-left hover:bg-sage-50 p-3 rounded-lg transition-colors"
                    >
                      <Share className="w-5 h-5 text-sage-500" />
                      <div>
                        <h3 className="font-semibold text-deep-brown">Compartilhar Grupo</h3>
                        <p className="text-xs text-soft-brown">Enviar convite via apps</p>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'members' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-deep-brown">Membros ({group.memberCount})</h3>
                    <button className="text-xs bg-sage-100 text-sage-700 px-3 py-1 rounded-full hover:bg-sage-200 transition-colors">
                      Gerenciar
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-sage-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                          <Crown className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-deep-brown">Você (Admin)</p>
                          <p className="text-xs text-soft-brown">maria@email.com</p>
                        </div>
                      </div>
                      <span className="text-xs bg-sage-500 text-white px-2 py-1 rounded-full">
                        Admin
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                          <Users className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium text-deep-brown">João Silva</p>
                          <p className="text-xs text-soft-brown">joao@email.com</p>
                        </div>
                      </div>
                      <span className="text-xs bg-gray-300 text-gray-700 px-2 py-1 rounded-full">
                        Membro
                      </span>
                    </div>
                  </div>
                </div>
              )}

                             {activeTab === 'categories' && (
                 <div className="space-y-4">
                   <div className="flex items-center justify-between">
                     <h3 className="font-semibold text-deep-brown">Categoria do Grupo</h3>
                     <button className="text-xs bg-sage-100 text-sage-700 px-3 py-1 rounded-full hover:bg-sage-200 transition-colors">
                       Editar
                     </button>
                   </div>

                   <div className="space-y-2">
                     <div className="flex items-center justify-between p-3 bg-sage-50 rounded-lg">
                       <div className="flex items-center space-x-3">
                         <div className="w-8 h-8 bg-sage-100 rounded-full flex items-center justify-center">
                           {getCategoryIcon(group.category)}
                         </div>
                         <div>
                           <p className="font-medium text-deep-brown">
                             {group.category === 'evangelho' ? 'Evangelho do Dia' :
                              group.category === 'oracao' ? 'Orações Guiadas' :
                              group.category === 'santos' ? 'Vidas dos Santos' :
                              group.category === 'espiritualidade' ? 'Espiritualidade Prática' :
                              group.category === 'familia' ? 'Meditação Familiar' :
                              'Casais em Oração'}
                           </p>
                           <p className="text-xs text-soft-brown">
                             {group.category === 'evangelho' ? 'Reflexões diárias gratuitas' :
                              group.category === 'oracao' ? 'Orações específicas' :
                              group.category === 'santos' ? 'Histórias dos santos' :
                              group.category === 'espiritualidade' ? 'Exercícios espirituais' :
                              group.category === 'familia' ? 'Atividades para toda a família' :
                              'Orações e reflexões para casais'}
                           </p>
                         </div>
                       </div>
                       {group.category === 'evangelho' ? (
                         <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                           Gratuito
                         </span>
                       ) : (
                         <span className="bg-accent-purple text-white text-xs px-2 py-1 rounded-full">
                           Premium
                         </span>
                       )}
                     </div>
                   </div>

                   <div className="bg-blue-50 rounded-lg p-4">
                     <div className="flex items-center space-x-2 mb-2">
                       <AlertTriangle className="w-4 h-4 text-blue-600" />
                       <span className="text-sm font-medium text-deep-brown">Informação</span>
                     </div>
                     <p className="text-xs text-soft-brown mb-3">
                       Categorias Premium requerem assinatura de R$ 9,90/mês para serem acessíveis aos membros.
                     </p>
                     <button
                       onClick={() => {
                         window.open('https://pay.kiwify.com.br/cY85DFX', '_blank')
                         toast.success('Redirecionando para assinatura premium...')
                       }}
                       className="w-full flex items-center justify-center space-x-2 bg-accent-gold text-white text-xs px-3 py-2 rounded-lg hover:bg-accent-gold/90 transition-colors"
                     >
                       <ExternalLink className="w-3 h-3" />
                       <span>Assinar Premium</span>
                     </button>
                   </div>
                 </div>
               )}
            </div>

            {/* Footer */}
            {group.isAdmin ? (
              <div className="p-6 border-t border-gray-100">
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="flex items-center space-x-2 w-full text-red-600 hover:text-red-700 p-3 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="font-medium">Deletar Grupo</span>
                </button>
              </div>
            ) : (
              <div className="p-6 border-t border-gray-100">
                <button
                  onClick={handleLeaveGroup}
                  className="flex items-center space-x-2 w-full text-orange-600 hover:text-orange-700 p-3 rounded-lg hover:bg-orange-50 transition-colors"
                >
                  <Users className="w-4 h-4" />
                  <span className="font-medium">Sair do Grupo</span>
                </button>
              </div>
            )}

            {/* Delete Confirmation Modal */}
            <AnimatePresence>
              {showDeleteConfirm && (
                <motion.div
                  className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    className="bg-white rounded-2xl w-full max-w-sm p-6"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                  >
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Trash2 className="w-8 h-8 text-red-600" />
                      </div>
                      <h3 className="text-lg font-bold text-deep-brown mb-2">
                        Deletar Grupo
                      </h3>
                      <p className="text-sm text-soft-brown">
                        Esta ação não pode ser desfeita. Todos os membros serão removidos.
                      </p>
                    </div>

                    <div className="flex space-x-3">
                      <button
                        onClick={() => setShowDeleteConfirm(false)}
                        className="btn-secondary flex-1"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={handleDeleteGroup}
                        className="btn-primary flex-1 bg-red-600 hover:bg-red-700"
                      >
                        Deletar
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
} 
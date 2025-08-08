'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  Users, 
  Lock, 
  Globe, 
  BookOpen, 
  Heart, 
  Star,
  Crown,
  Check,
  AlertCircle,
  Plus,
  ExternalLink,
  Calendar,
  Clock
} from 'lucide-react'
import { toast } from 'sonner'
import { groupSupabase } from '@/lib/supabaseGroups'
import { adminSupabase } from '@/lib/supabaseAdmin'
import { checkPremiumAccess } from '@/lib/supabase'
import { notifications } from '@/lib/supabase'

// Mapeamento de ícones para categorias
const categoryIcons = {
  'Evangelho do dia': BookOpen,
  'Oração': Heart,
  'Santos': Star,
  'Espiritualidade': Crown,
  'Família': Users,
  'default': BookOpen
}

// Mapeamento de cores para categorias
const categoryColors = {
  'Evangelho do dia': 'bg-sage-100 text-sage-700',
  'Oração': 'bg-accent-gold/10 text-accent-gold',
  'Santos': 'bg-accent-purple/10 text-accent-purple',
  'Espiritualidade': 'bg-accent-orange/10 text-accent-orange',
  'Família': 'bg-accent-teal/10 text-accent-teal',
  'default': 'bg-sage-100 text-sage-700'
}

const categoryIconColors = {
  'Evangelho do dia': 'text-sage-600',
  'Oração': 'text-accent-gold',
  'Santos': 'text-accent-purple',
  'Espiritualidade': 'text-accent-orange',
  'Família': 'text-accent-teal',
  'default': 'text-sage-600'
}

// Dias da semana
const weekDays = [
  { id: 1, name: 'Segunda-feira', short: 'Seg' },
  { id: 2, name: 'Terça-feira', short: 'Ter' },
  { id: 3, name: 'Quarta-feira', short: 'Qua' },
  { id: 4, name: 'Quinta-feira', short: 'Qui' },
  { id: 5, name: 'Sexta-feira', short: 'Sex' },
  { id: 6, name: 'Sábado', short: 'Sáb' },
  { id: 0, name: 'Domingo', short: 'Dom' }
]

interface CreateGroupModalProps {
  isOpen: boolean
  onClose: () => void
  onGroupCreated: (group: any) => void
}

export default function CreateGroupModal({ isOpen, onClose, onGroupCreated }: CreateGroupModalProps) {
  const [step, setStep] = useState(1)
  const [groupData, setGroupData] = useState({
    name: '',
    description: '',
    isPrivate: true,
    selectedCategory: '', // Será definido após carregar as categorias
    selectedDays: [] as number[] // Dias da semana selecionados
  })
  const [showPremiumModal, setShowPremiumModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [categories, setCategories] = useState<any[]>([])
  const [categoriesLoading, setCategoriesLoading] = useState(true)
  const [creating, setCreating] = useState(false)

  // Carregar categorias do Supabase
  useEffect(() => {
    if (isOpen) {
      loadCategories()
    }
  }, [isOpen])

  const loadCategories = async () => {
    try {
      setCategoriesLoading(true)
      const categoriesData = await adminSupabase.getCategories()
      setCategories(categoriesData)
      
      // Definir categoria padrão (Evangelho do dia se existir)
      const defaultCategory = categoriesData.find(cat => cat.name === 'Evangelho do dia')
      if (defaultCategory) {
        setGroupData(prev => ({ ...prev, selectedCategory: defaultCategory.id }))
      }
    } catch (error) {
      console.error('Erro ao carregar categorias:', error)
      toast.error('Erro ao carregar categorias')
    } finally {
      setCategoriesLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string | boolean | number[]) => {
    setGroupData(prev => ({ ...prev, [field]: value }))
  }

  const handleCategorySelect = async (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId)
    
    if (category && category.name !== 'Evangelho do dia') {
      // Verificar se usuário tem acesso premium
      const userId = '00000000-0000-0000-0000-000000000001' // Temporário
      const { hasAccess } = await checkPremiumAccess(userId)
      
      if (!hasAccess) {
        setShowPremiumModal(true)
        return
      }
    }
    
    setGroupData(prev => ({ 
      ...prev, 
      selectedCategory: categoryId,
      selectedDays: category?.name !== 'Evangelho do dia' ? [] : prev.selectedDays
    }))
    setStep(1)
  }

  const handleDayToggle = (dayId: number) => {
    setGroupData(prev => ({
      ...prev,
      selectedDays: prev.selectedDays.includes(dayId)
        ? prev.selectedDays.filter(id => id !== dayId)
        : [...prev.selectedDays, dayId].sort()
    }))
  }

  const getSelectedCategoryName = () => {
    const selectedCategory = categories.find(cat => cat.id === groupData.selectedCategory)
    return selectedCategory?.name || 'Selecionar categoria'
  }

  const isNonEvangelhoCategory = () => {
    const selectedCategory = categories.find(cat => cat.id === groupData.selectedCategory)
    return selectedCategory && selectedCategory.name !== 'Evangelho do dia'
  }

  const handleCreateGroup = async () => {
    if (!groupData.name || !groupData.selectedCategory) {
      toast.error('Preencha todos os campos obrigatórios')
      return
    }

    // Verificar se dias foram selecionados para categorias não-Evangelho
    if (isNonEvangelhoCategory() && groupData.selectedDays.length === 0) {
      toast.error('Selecione pelo menos um dia da semana para receber conteúdo')
      return
    }

    try {
      setCreating(true)
      
      // Criar grupo
      const newGroup = await groupSupabase.createGroup({
        name: groupData.name,
        description: groupData.description,
        categoryId: groupData.selectedCategory,
        createdBy: '00000000-0000-0000-0000-000000000001',
        isPrivate: groupData.isPrivate,
        maxMembers: 50,
        scheduleDays: isNonEvangelhoCategory() ? groupData.selectedDays : null
      })

      if (!newGroup) {
        toast.error('Erro ao criar grupo')
        return
      }

      // Adicionar criador como admin
      await groupSupabase.addMember({
        groupId: newGroup.id,
        userId: '00000000-0000-0000-0000-000000000001',
        role: 'admin'
      })

      // Criar configurações padrão
      await groupSupabase.updateGroupSettings(newGroup.id, {
        allowNewMembers: true,
        requireApproval: false,
        allowComments: true,
        allowLikes: true,
        autoApproveComments: true
      })

      // Enviar notificação para o criador
      await notifications.sendNotification(
        '00000000-0000-0000-0000-000000000001',
        'system',
        'Grupo Criado!',
        `O grupo "${groupData.name}" foi criado com sucesso.`,
        undefined,
        undefined,
        { groupId: newGroup.id, groupName: groupData.name }
      )

      toast.success('Grupo criado com sucesso!')
      onGroupCreated(newGroup)
      onClose()
    } catch (error) {
      console.error('Erro ao criar grupo:', error)
      toast.error('Erro ao criar grupo')
    } finally {
      setCreating(false)
    }
  }

  const handlePremiumSubscribe = () => {
    // Redirecionar para a página de assinatura premium
    window.open('https://pay.kiwify.com.br/cY85DFX', '_blank')
    toast.success('Redirecionando para assinatura premium...')
    setShowPremiumModal(false)
  }

  const generateInviteCode = () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += characters[Math.floor(Math.random() * characters.length)];
    }
    return code;
  };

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
                <h2 className="text-xl font-bold text-deep-brown">
                  {step === 1 ? 'Criar Novo Grupo' : 'Escolher Categoria'}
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
            <div className="p-6">
              {step === 1 ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-deep-brown mb-2">
                      Nome do Grupo
                    </label>
                    <input
                      type="text"
                      value={groupData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="input w-full"
                      placeholder="Ex: Família Silva"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-deep-brown mb-2">
                      Descrição (opcional)
                    </label>
                    <textarea
                      value={groupData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      className="input w-full resize-none"
                      rows={3}
                      placeholder="Descreva o propósito do grupo..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-deep-brown mb-2">
                      Privacidade
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name="privacy"
                          checked={groupData.isPrivate}
                          onChange={() => handleInputChange('isPrivate', true)}
                          className="text-accent-gold"
                        />
                        <Lock className="w-4 h-4 text-soft-brown" />
                        <span className="text-sm text-deep-brown">Privado</span>
                      </label>
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name="privacy"
                          checked={!groupData.isPrivate}
                          onChange={() => handleInputChange('isPrivate', false)}
                          className="text-accent-gold"
                        />
                        <Globe className="w-4 h-4 text-soft-brown" />
                        <span className="text-sm text-deep-brown">Público</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-deep-brown mb-2">
                      Categoria
                    </label>
                    <button
                      onClick={() => setStep(2)}
                      className="w-full p-3 border border-gray-200 rounded-lg text-left hover:border-accent-gold transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-deep-brown">
                          {getSelectedCategoryName()}
                        </span>
                        <span className="text-sm text-soft-brown">Alterar</span>
                      </div>
                    </button>
                  </div>

                  {/* Seleção de dias da semana para categorias não-Evangelho */}
                  {isNonEvangelhoCategory() && (
                    <div>
                      <label className="block text-sm font-medium text-deep-brown mb-2">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>Dias da semana para conteúdo</span>
                        </div>
                      </label>
                      <div className="space-y-2">
                        <p className="text-xs text-soft-brown">
                          Escolha os dias em que o grupo receberá novo conteúdo sequencialmente
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {weekDays.map((day) => (
                            <button
                              key={day.id}
                              onClick={() => handleDayToggle(day.id)}
                              className={`p-3 rounded-lg border transition-all ${
                                groupData.selectedDays.includes(day.id)
                                  ? 'border-accent-gold bg-accent-gold/10 text-accent-gold'
                                  : 'border-gray-200 text-soft-brown hover:border-gray-300'
                              }`}
                            >
                              <div className="text-center">
                                <div className="text-sm font-medium">{day.short}</div>
                                <div className="text-xs opacity-75">{day.name}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                        {groupData.selectedDays.length > 0 && (
                          <div className="mt-3 p-3 bg-sage-50 rounded-lg">
                            <div className="flex items-center space-x-2 mb-2">
                              <Clock className="w-4 h-4 text-sage-600" />
                              <span className="text-sm font-medium text-sage-700">
                                Conteúdo será carregado sequencialmente
                              </span>
                            </div>
                            <p className="text-xs text-sage-600">
                              Sessão 1 no primeiro dia escolhido, Sessão 2 no próximo, e assim por diante.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleCreateGroup}
                    disabled={loading || creating || (isNonEvangelhoCategory() && groupData.selectedDays.length === 0)}
                    className="btn-primary w-full flex items-center justify-center space-x-2"
                  >
                    {creating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Criando...</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Criar Grupo</span>
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-soft-brown mb-4">
                    Escolha a categoria de conteúdo para o seu grupo:
                  </p>
                  
                  <div className="grid gap-3">
                    {categoriesLoading ? (
                      <div className="text-center py-8">
                        <div className="w-8 h-8 border-4 border-accent-gold border-t-transparent rounded-full animate-spin mx-auto"></div>
                        <p className="text-sm text-soft-brown mt-2">Carregando categorias...</p>
                      </div>
                    ) : categories.length === 0 ? (
                      <div className="text-center py-8">
                        <AlertCircle className="w-10 h-10 text-soft-brown mx-auto mb-4" />
                        <p className="text-sm text-soft-brown">Nenhuma categoria encontrada. Por favor, adicione uma categoria no painel de administração.</p>
                      </div>
                    ) : (
                      categories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => handleCategorySelect(category.id)}
                          className="p-4 border border-gray-200 rounded-lg hover:border-accent-gold transition-all hover:shadow-sm"
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg ${categoryColors[category.name as keyof typeof categoryColors] || categoryColors['default']}`}>
                              {(() => {
                                const IconComponent = categoryIcons[category.name as keyof typeof categoryIcons] || categoryIcons['default']
                                return <IconComponent className={`w-5 h-5 ${categoryIconColors[category.name as keyof typeof categoryIconColors] || categoryIconColors['default']}`} />
                              })()}
                            </div>
                            <div className="flex-1 text-left">
                              <div className="flex items-center space-x-2">
                                <h3 className="font-medium text-deep-brown">{category.name}</h3>
                                {category.name === 'Evangelho do dia' && (
                                  <span className="px-2 py-1 text-xs bg-green-100 text-green-600 rounded-full">
                                    Grátis
                                  </span>
                                )}
                                {category.name !== 'Evangelho do dia' && (
                                  <span className="px-2 py-1 text-xs bg-accent-gold/10 text-accent-gold rounded-full">
                                    Premium
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-soft-brown mt-1">{category.description}</p>
                            </div>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Modal Premium */}
          <AnimatePresence>
            {showPremiumModal && (
              <motion.div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-60 flex items-center justify-center p-4"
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
                  <div className="text-center">
                    <Crown className="w-12 h-12 text-accent-gold mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-deep-brown mb-2">
                      Conteúdo Premium
                    </h3>
                    <p className="text-sm text-soft-brown mb-6">
                      Esta categoria faz parte do plano premium. Assine por apenas R$ 9,90/mês para acessar todo o conteúdo.
                    </p>
                    <div className="space-y-3">
                      <button
                        onClick={handlePremiumSubscribe}
                        className="btn-primary w-full"
                      >
                        Assinar Premium
                      </button>
                      <button
                        onClick={() => setShowPremiumModal(false)}
                        className="btn-secondary w-full"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
} 
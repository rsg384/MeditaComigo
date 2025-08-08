'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  Heart, 
  Users, 
  Plus, 
  UserPlus, 
  TrendingUp, 
  Calendar,
  BookOpen,
  MessageCircle,
  Settings,
  Bell,
  Search,
  Star,
  Crown,
  Lock,
  Globe
} from 'lucide-react'
import { toast } from 'sonner'
import BottomNavigation from '@/components/navigation/BottomNavigation'
import { adminSupabase } from '@/lib/supabaseAdmin'
import { groupSupabase } from '@/lib/supabaseGroups'
import { Group } from '@/lib/groupTypes'
import HtmlContent from '@/components/ui/HtmlContent'

// Dados mockados para demonstração
const mockUser = {
  name: 'Maria Silva',
  streak: 7,
  totalGroups: 3,
  totalComments: 24
}

// Conteúdo padrão caso não encontre no banco
const defaultContent = {
  title: 'Evangelho do Dia',
  date: new Date().toLocaleDateString('pt-BR', { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  }),
  imageUrl: undefined as string | undefined,
  text: 'Naquele tempo, Jesus disse aos seus discípulos: "Vós sois o sal da terra. Ora, se o sal se tornar insípido, com que salgaremos? Para nada mais serve senão para ser lançado fora e pisado pelos homens."',
  reflection: 'O sal tem a função de dar sabor e conservar. Como cristãos, somos chamados a dar sabor ao mundo com o amor de Cristo e a conservar os valores do Reino.',
  question: 'Como você pode ser "sal da terra" na sua família, trabalho ou comunidade hoje?',
  isFavorited: false
}

export default function DashboardPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('home')
  const [showCreateGroup, setShowCreateGroup] = useState(false)
  const [content, setContent] = useState(defaultContent)
  const [loading, setLoading] = useState(true)
  const [groups, setGroups] = useState<Group[]>([])
  const [groupsLoading, setGroupsLoading] = useState(true)

  // Carregar conteúdo do Evangelho do Dia
  useEffect(() => {
    loadTodayContent()
  }, [])

  // Carregar grupos do usuário
  useEffect(() => {
    loadUserGroups()
  }, [])

  const loadTodayContent = async () => {
    try {
      setLoading(true)
      const todayContent = await adminSupabase.getTodayGospelContent()
      
      if (todayContent) {
        // Formatar a data para exibição
        const formattedDate = new Date(todayContent.date).toLocaleDateString('pt-BR', {
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        })

        setContent({
          title: todayContent.title,
          date: formattedDate,
          imageUrl: todayContent.imageUrl,
          text: todayContent.text,
          reflection: todayContent.reflection,
          question: todayContent.question,
          isFavorited: false
        })
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo:', error)
      toast.error('Erro ao carregar conteúdo')
    } finally {
      setLoading(false)
    }
  }

  const loadUserGroups = async () => {
    try {
      setGroupsLoading(true)
      const userGroups = await groupSupabase.getGroups('00000000-0000-0000-0000-000000000001') // UUID temporário
      setGroups(userGroups)
    } catch (error) {
      console.error('Erro ao carregar grupos:', error)
      toast.error('Erro ao carregar grupos')
    } finally {
      setGroupsLoading(false)
    }
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Bom dia'
    if (hour < 18) return 'Boa tarde'
    return 'Boa noite'
  }

  const handleCreateGroup = () => {
    router.push('/groups')
  }

  const handleJoinGroup = () => {
    router.push('/groups')
  }

  const handleInviteFriend = () => {
    const inviteCode = 'MC123456'
    navigator.clipboard.writeText(inviteCode)
    toast.success('Código de convite copiado!')
  }

  const handleViewProgress = () => {
    router.push('/diary')
  }

  const handleCommentGroups = () => {
    // Redirecionar para a página de grupos para comentar
    router.push('/groups')
    toast.success('Redirecionando para comentar nos grupos...')
  }

  const handleToggleFavorite = () => {
    setContent(prev => ({
      ...prev,
      isFavorited: !prev.isFavorited
    }))
    
    if (!content.isFavorited) {
      toast.success('Conteúdo adicionado aos favoritos!')
    } else {
      toast.success('Conteúdo removido dos favoritos!')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-warm-beige to-cream flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-white/20 p-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-deep-brown">
                {getGreeting()}, {mockUser.name}
              </h1>
              <p className="text-sm text-soft-brown">
                {mockUser.streak} dias seguidos
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="p-2 text-soft-brown hover:text-deep-brown transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 text-soft-brown hover:text-deep-brown transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6 pb-20">
        {/* Today's Content Card */}
        <motion.div
          className="card p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-deep-brown">
                {content.title}
              </h2>
              <p className="text-sm text-soft-brown">{content.date}</p>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-sage-500" />
            </div>
          </div>

          {loading ? (
            <div className="space-y-4">
              <div className="animate-pulse">
                <div className="bg-sage-50 rounded-lg p-4">
                  <div className="h-4 bg-sage-200 rounded mb-2"></div>
                  <div className="h-4 bg-sage-200 rounded mb-2"></div>
                  <div className="h-4 bg-sage-200 rounded w-3/4"></div>
                </div>
                <div className="bg-accent-gold/10 rounded-lg p-4">
                  <div className="h-4 bg-accent-gold/20 rounded mb-2"></div>
                  <div className="h-4 bg-accent-gold/20 rounded mb-2"></div>
                  <div className="h-4 bg-accent-gold/20 rounded w-2/3"></div>
                </div>
                <div className="bg-accent-purple/10 rounded-lg p-4">
                  <div className="h-4 bg-accent-purple/20 rounded mb-2"></div>
                  <div className="h-4 bg-accent-purple/20 rounded w-4/5"></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Imagem do conteúdo */}
              {content.imageUrl && (
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-deep-brown mb-2">Imagem</h3>
                  <div className="flex justify-center">
                    <img 
                      src={content.imageUrl} 
                      alt="Imagem do conteúdo" 
                      className="max-w-full h-48 object-cover rounded-lg shadow-sm"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                  </div>
                </div>
              )}

              <div className="bg-sage-50 rounded-lg p-4">
                <h3 className="font-semibold text-deep-brown mb-2">Texto</h3>
                <HtmlContent 
                  content={content.text} 
                  className="text-soft-brown leading-relaxed" 
                />
              </div>

              <div className="bg-accent-gold/10 rounded-lg p-4">
                <h3 className="font-semibold text-deep-brown mb-2 flex items-center">
                  <BookOpen className="w-4 h-4 mr-2 text-accent-gold" />
                  Reflexão
                </h3>
                <HtmlContent 
                  content={content.reflection} 
                  className="text-soft-brown leading-relaxed" 
                />
              </div>

              <div className="bg-accent-purple/10 rounded-lg p-4">
                <h3 className="font-semibold text-deep-brown mb-2 flex items-center">
                  <MessageCircle className="w-4 h-4 mr-2 text-accent-purple" />
                  Pergunta para Reflexão
                </h3>
                <HtmlContent 
                  content={content.question} 
                  className="text-soft-brown leading-relaxed" 
                />
              </div>
            </div>
          )}

          <div className="mt-6 flex space-x-3">
            <button 
              onClick={handleCommentGroups}
              className="btn-primary flex-1 flex items-center justify-center space-x-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Comentar nos Grupos</span>
            </button>
            <button 
              onClick={handleToggleFavorite}
              className={`btn-secondary flex items-center justify-center space-x-2 ${
                content.isFavorited ? 'bg-accent-gold text-white' : ''
              }`}
            >
              <Star className={`w-4 h-4 ${content.isFavorited ? 'fill-current' : ''}`} />
              <span>Favoritar</span>
            </button>
          </div>
        </motion.div>

        {/* My Groups */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-deep-brown">Meus Grupos</h2>
            <button 
              onClick={() => router.push('/groups')}
              className="text-sage-600 hover:text-sage-700 text-sm font-medium"
            >
              Ver todos
            </button>
          </div>

          {groupsLoading ? (
            <div className="space-y-4">
              <div className="animate-pulse">
                <div className="bg-sage-50 rounded-lg p-4">
                  <div className="h-4 bg-sage-200 rounded mb-2"></div>
                  <div className="h-4 bg-sage-200 rounded mb-2"></div>
                  <div className="h-4 bg-sage-200 rounded w-3/4"></div>
                </div>
                <div className="bg-accent-gold/10 rounded-lg p-4">
                  <div className="h-4 bg-accent-gold/20 rounded mb-2"></div>
                  <div className="h-4 bg-accent-gold/20 rounded mb-2"></div>
                  <div className="h-4 bg-accent-gold/20 rounded w-2/3"></div>
                </div>
                <div className="bg-accent-purple/10 rounded-lg p-4">
                  <div className="h-4 bg-accent-purple/20 rounded mb-2"></div>
                  <div className="h-4 bg-accent-purple/20 rounded w-4/5"></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {groups.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-soft-brown mx-auto mb-3" />
                  <p className="text-soft-brown text-sm">Nenhum grupo ainda</p>
                  <button 
                    onClick={() => router.push('/groups')}
                    className="text-sage-600 hover:text-sage-700 text-sm font-medium mt-2"
                  >
                    Criar primeiro grupo
                  </button>
                </div>
              ) : (
                groups.slice(0, 3).map((group, index) => (
                  <motion.div
                    key={group.id}
                    className="card p-4 cursor-pointer hover:shadow-medium transition-all"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    onClick={() => router.push(`/groups/${group.id}`)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                          <Users className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold text-deep-brown truncate">{group.name}</h3>
                            {group.isPrivate ? (
                              <Lock className="w-4 h-4 text-soft-brown" />
                            ) : (
                              <Globe className="w-4 h-4 text-soft-brown" />
                            )}
                            {group.currentUserRole === 'admin' && (
                              <Crown className="w-4 h-4 text-accent-gold" />
                            )}
                          </div>
                          <p className="text-sm text-soft-brown">
                            {group.memberCount || 0} membros • {group.category?.name || 'Sem categoria'}
                          </p>
                          <p className="text-xs text-soft-brown">
                            {group.currentUserRole === 'admin' ? 'Administrador' : 'Membro'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-lg font-semibold text-deep-brown">Ações Rápidas</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={handleCreateGroup}
              className="card p-4 text-center hover:shadow-medium transition-all"
            >
              <Plus className="w-8 h-8 text-sage-500 mx-auto mb-2" />
              <h3 className="font-semibold text-deep-brown">Criar Grupo</h3>
              <p className="text-xs text-soft-brown">Forme uma nova comunidade</p>
            </button>

            <button
              onClick={handleJoinGroup}
              className="card p-4 text-center hover:shadow-medium transition-all"
            >
              <UserPlus className="w-8 h-8 text-sage-500 mx-auto mb-2" />
              <h3 className="font-semibold text-deep-brown">Entrar em Grupo</h3>
              <p className="text-xs text-soft-brown">Use código de convite</p>
            </button>

            <button
              onClick={handleInviteFriend}
              className="card p-4 text-center hover:shadow-medium transition-all"
            >
              <Users className="w-8 h-8 text-sage-500 mx-auto mb-2" />
              <h3 className="font-semibold text-deep-brown">Convidar Amigo</h3>
              <p className="text-xs text-soft-brown">Compartilhe o app</p>
            </button>

            <button
              onClick={handleViewProgress}
              className="card p-4 text-center hover:shadow-medium transition-all"
            >
              <TrendingUp className="w-8 h-8 text-sage-500 mx-auto mb-2" />
              <h3 className="font-semibold text-deep-brown">Meu Progresso</h3>
              <p className="text-xs text-soft-brown">Veja suas conquistas</p>
            </button>
          </div>
        </motion.div>
      </main>

      {/* Bottom Navigation */}
      <div className="flex-shrink-0">
        <BottomNavigation />
      </div>
    </div>
  )
} 
'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { 
  ArrowLeft,
  Users,
  Settings,
  Lock,
  Globe,
  Crown,
  AlertTriangle
} from 'lucide-react'
import { toast } from 'sonner'
import GroupContent from '@/components/groups/GroupContent'
import MessageItem from '@/components/groups/MessageItem'
import MessageInput from '@/components/groups/MessageInput'
import { groupSupabase } from '@/lib/supabaseGroups'
import { adminSupabase } from '@/lib/supabaseAdmin'
import { Group, GroupComment } from '@/lib/groupTypes'
import { supabase } from '@/lib/supabase'

export default function GroupDetailPage() {
  const router = useRouter()
  const params = useParams()
  const groupId = params.id as string
  
  const [group, setGroup] = useState<Group | null>(null)
  const [loading, setLoading] = useState(true)
  const [accessDenied, setAccessDenied] = useState(false)
  const [messages, setMessages] = useState<GroupComment[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [groupContent, setGroupContent] = useState<any>(null)
  const [contentLoading, setContentLoading] = useState(true)

  // Carregar dados do grupo
  useEffect(() => {
    loadGroupData()
  }, [groupId])

  const loadGroupData = async () => {
    try {
      setLoading(true)
      const userId = '00000000-0000-0000-0000-000000000001' // UUID temporário
      const groupData = await groupSupabase.getGroupById(groupId, userId)
      
      if (groupData) {
        // Verificar se o usuário tem acesso ao grupo
        const hasAccess = await checkGroupAccess(groupData, userId)
        
        if (!hasAccess) {
          setAccessDenied(true)
          setLoading(false)
          return
        }
        
        setGroup(groupData)
        await loadGroupContent(groupData)
        await loadMessages()
      } else {
        toast.error('Grupo não encontrado')
        router.push('/groups')
      }
    } catch (error) {
      console.error('Erro ao carregar grupo:', error)
      toast.error('Erro ao carregar grupo')
    } finally {
      setLoading(false)
    }
  }

  const checkGroupAccess = async (groupData: Group, userId: string): Promise<boolean> => {
    // Se o grupo é público, qualquer usuário pode acessar
    if (!groupData.isPrivate) {
      return true
    }
    
    // Se o grupo é privado, verificar se o usuário é membro
    try {
      const { data: memberData } = await supabase
        .from('group_members')
        .select('*')
        .eq('group_id', groupData.id)
        .eq('user_id', userId)
        .single()
      
      return !!memberData
    } catch (error) {
      console.error('Erro ao verificar acesso ao grupo:', error)
      return false
    }
  }

  const loadGroupContent = async (groupData: Group) => {
    try {
      setContentLoading(true)
      
      // Verificar se o grupo tem categoria definida
      if (!groupData.categoryId) {
        setContentLoading(false)
        return
      }
      
      // Buscar categoria
      const categories = await adminSupabase.getCategories()
      const category = categories.find(cat => cat.id === groupData.categoryId)
      
      if (!category) {
        setContentLoading(false)
        return
      }

      console.log('📚 Carregando conteúdo para categoria:', category.name)

      // Se for "Evangelho do dia", buscar conteúdo atual baseado na data
      if (category.name === 'Evangelho do dia') {
        const currentContent = await adminSupabase.getCurrentContentByCategory(groupData.categoryId, category.name)
        
        if (currentContent) {
          console.log('✅ Conteúdo atual encontrado:', currentContent.title)
          setGroupContent({
            title: currentContent.title,
            date: new Date().toLocaleDateString('pt-BR', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            }),
            imageUrl: currentContent.imageUrl,
            text: currentContent.text,
            reflection: currentContent.reflection,
            question: currentContent.question,
            category: 'evangelho'
          })
        } else {
          console.log('⚠️ Nenhum conteúdo atual encontrado para Evangelho do dia')
        }
      } else {
        // Para outras categorias, implementar lógica de carregamento sequencial baseado nos dias selecionados
        const contentList = await adminSupabase.getContentByCategory(groupData.categoryId)
        
        if (contentList && contentList.length > 0) {
          // Ordenar por número da sessão
          const sortedContent = contentList.sort((a: any, b: any) => a.sessionNumber - b.sessionNumber)
          
          // Verificar se o grupo tem dias de programação definidos
          if (groupData.scheduleDays && groupData.scheduleDays.length > 0) {
            // Implementar lógica de carregamento sequencial baseado nos dias selecionados
            const currentSession = await getCurrentSessionForGroup(groupData, sortedContent)
            
            if (currentSession) {
              setGroupContent({
                title: `${category.name} - Sessão ${currentSession.sessionNumber}`,
                date: new Date(currentSession.date).toLocaleDateString('pt-BR', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                }),
                imageUrl: currentSession.imageUrl,
                text: currentSession.text,
                reflection: currentSession.reflection,
                question: currentSession.question,
                category: category.name.toLowerCase().replace(/\s+/g, ''),
                allSessions: sortedContent,
                currentSessionNumber: currentSession.sessionNumber
              })
            } else {
              // Se não há sessão atual, mostrar a primeira
              const firstContent = sortedContent[0]
              setGroupContent({
                title: `${category.name} - Sessão ${firstContent.sessionNumber}`,
                date: new Date(firstContent.date).toLocaleDateString('pt-BR', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                }),
                imageUrl: firstContent.imageUrl,
                text: firstContent.text,
                reflection: firstContent.reflection,
                question: firstContent.question,
                category: category.name.toLowerCase().replace(/\s+/g, ''),
                allSessions: sortedContent,
                currentSessionNumber: firstContent.sessionNumber
              })
            }
          } else {
            // Se não há dias de programação, mostrar a primeira sessão por padrão
            const firstContent = sortedContent[0]
            setGroupContent({
              title: `${category.name} - Sessão ${firstContent.sessionNumber}`,
              date: new Date(firstContent.date).toLocaleDateString('pt-BR', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              }),
              imageUrl: firstContent.imageUrl,
              text: firstContent.text,
              reflection: firstContent.reflection,
              question: firstContent.question,
              category: category.name.toLowerCase().replace(/\s+/g, ''),
              allSessions: sortedContent,
              currentSessionNumber: firstContent.sessionNumber
            })
          }
        }
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo:', error)
    } finally {
      setContentLoading(false)
    }
  }

  // Função para determinar a sessão atual baseada nos dias selecionados
  const getCurrentSessionForGroup = async (groupData: Group, sortedContent: any[]): Promise<any | null> => {
    if (!groupData.scheduleDays || groupData.scheduleDays.length === 0) {
      return sortedContent[0] || null
    }

    const today = new Date()
    const todayDayOfWeek = today.getDay() // 0 = Domingo, 1 = Segunda, etc.
    
    // Verificar se hoje é um dos dias selecionados
    if (!groupData.scheduleDays.includes(todayDayOfWeek)) {
      console.log('📅 Hoje não é um dia de programação para este grupo')
      return null
    }

    // Calcular quantos dias de programação já passaram desde o início
    const startDate = new Date(groupData.createdAt)
    const daysSinceStart = Math.floor((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))
    
    // Contar quantos dias de programação já passaram
    let scheduledDaysPassed = 0
    for (let i = 0; i <= daysSinceStart; i++) {
      const checkDate = new Date(startDate)
      checkDate.setDate(startDate.getDate() + i)
      const dayOfWeek = checkDate.getDay()
      
      if (groupData.scheduleDays.includes(dayOfWeek)) {
        scheduledDaysPassed++
      }
    }

    // Determinar qual sessão deve ser mostrada (baseado em quantos dias de programação já passaram)
    const sessionIndex = (scheduledDaysPassed - 1) % sortedContent.length
    const currentSession = sortedContent[sessionIndex]

    console.log(`📊 Cálculo de sessão: ${scheduledDaysPassed} dias de programação passaram, sessão ${sessionIndex + 1}`)

    return currentSession || sortedContent[0]
  }

  const loadMessages = async () => {
    try {
      const messagesData = await groupSupabase.getGroupComments(groupId, '00000000-0000-0000-0000-000000000001')
      setMessages(messagesData)
    } catch (error) {
      console.error('Erro ao carregar mensagens:', error)
    }
  }

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return

    console.log('🚀 Iniciando envio de mensagem...')
    console.log('📝 Mensagem:', newMessage.trim())
    console.log('👥 Group ID:', groupId)

    try {
      const messageData = {
        groupId: groupId,
        userId: '00000000-0000-0000-0000-000000000001', // UUID temporário
        content: newMessage.trim()
      }

      console.log('📤 Dados da mensagem:', messageData)

      const newComment = await groupSupabase.addComment(messageData)
      
      console.log('📨 Resposta do addComment:', newComment)
      
      if (newComment) {
        console.log('✅ Comentário criado com sucesso, atualizando estado...')
        setMessages(prev => [newComment, ...prev])
        setNewMessage('')
        toast.success('Mensagem enviada!')
        console.log('🎉 Mensagem enviada com sucesso!')
      } else {
        console.error('❌ addComment retornou null')
        toast.error('Erro ao enviar mensagem')
      }
    } catch (error) {
      console.error('💥 Erro ao enviar mensagem:', error)
      toast.error('Erro ao enviar mensagem')
    }
  }

  const handleLikeMessage = async (messageId: string) => {
    try {
      const success = await groupSupabase.toggleCommentLike(messageId, '00000000-0000-0000-0000-000000000001')
      
      if (success) {
        // Atualizar mensagens localmente
        setMessages(prev => prev.map(msg => {
          if (msg.id === messageId) {
            return {
              ...msg,
              isLiked: !msg.isLiked,
              likesCount: msg.isLiked ? (msg.likesCount || 1) - 1 : (msg.likesCount || 0) + 1
            }
          }
          return msg
        }))
      }
    } catch (error) {
      console.error('Erro ao curtir mensagem:', error)
    }
  }

  const groupMessagesByDate = (messages: GroupComment[]) => {
    const grouped: { [key: string]: GroupComment[] } = {}
    
    messages.forEach(message => {
      const date = new Date(message.createdAt).toLocaleDateString('pt-BR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })
      
      if (!grouped[date]) {
        grouped[date] = []
      }
      grouped[date].push(message)
    })
    
    return grouped
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sage-50 to-cream">
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-accent-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-soft-brown">Carregando grupo...</p>
          </div>
        </div>
      </div>
    )
  }

  if (accessDenied) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sage-50 to-cream flex flex-col">
        {/* Header */}
        <div className="flex-shrink-0 bg-white shadow-sm border-b border-gray-100 p-4">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => router.back()}
              className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-lg font-semibold text-deep-brown">Acesso Negado</h1>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="w-10 h-10 text-red-500" />
            </div>
            <h2 className="text-xl font-bold text-deep-brown mb-3">Acesso Negado</h2>
            <p className="text-soft-brown mb-6">
              Este grupo é privado e você não é membro. Para acessar grupos privados, você precisa:
            </p>
            <div className="space-y-3 text-left mb-8">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-accent-gold rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">1</span>
                </div>
                <p className="text-sm text-soft-brown">
                  Ser convidado por um membro do grupo usando o código de convite
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-accent-gold rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">2</span>
                </div>
                <p className="text-sm text-soft-brown">
                  Ser adicionado diretamente por um administrador do grupo
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <button
                onClick={() => router.push('/groups')}
                className="w-full bg-accent-gold text-white rounded-lg py-3 font-medium hover:bg-accent-gold/90 transition-colors"
              >
                Voltar aos Grupos
              </button>
              <button
                onClick={() => router.push('/groups?join=true')}
                className="w-full bg-white border border-accent-gold text-accent-gold rounded-lg py-3 font-medium hover:bg-accent-gold/5 transition-colors"
              >
                Entrar em um Grupo
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!group) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sage-50 to-cream">
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <p className="text-soft-brown">Grupo não encontrado</p>
          </div>
        </div>
      </div>
    )
  }

  const groupedMessages = groupMessagesByDate(messages)

  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-50 to-cream flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 bg-white shadow-sm border-b border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => router.back()}
              className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-lg font-semibold text-deep-brown">{group.name}</h1>
              <div className="flex items-center space-x-2 text-sm text-soft-brown">
                <Users className="w-4 h-4" />
                <span>{group.memberCount || 0} membros</span>
                {group.isPrivate ? (
                  <Lock className="w-4 h-4" />
                ) : (
                  <Globe className="w-4 h-4" />
                )}
                {group.currentUserRole === 'admin' && (
                  <Crown className="w-4 h-4 text-accent-gold" />
                )}
              </div>
            </div>
          </div>
          
          <button className="p-2 text-soft-brown hover:text-deep-brown transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {/* Conteúdo da Categoria */}
        <div>
          {contentLoading ? (
            <div className="text-center py-8">
              <div className="w-8 h-8 border-4 border-accent-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-soft-brown">Carregando conteúdo...</p>
            </div>
          ) : groupContent ? (
            <GroupContent 
              category={groupContent.category} 
              content={groupContent}
            />
          ) : (
            <div className="text-center py-8">
              <p className="text-soft-brown">Nenhum conteúdo disponível para esta categoria</p>
            </div>
          )}
        </div>

        {/* Separador */}
        {groupContent && messages.length > 0 && (
          <div className="flex items-center space-x-4 py-4">
            <div className="flex-1 border-t border-gray-200"></div>
            <span className="text-sm text-soft-brown font-medium">Reflexões dos Membros</span>
            <div className="flex-1 border-t border-gray-200"></div>
          </div>
        )}

        {/* Mensagens */}
        <div className="space-y-4">
          {Object.entries(groupedMessages).map(([date, dateMessages]) => (
            <div key={date} className="space-y-3">
              {/* Date Separator */}
              <div className="flex justify-center">
                <div className="bg-white px-4 py-1 rounded-full text-xs text-soft-brown border border-gray-200">
                  {date}
                </div>
              </div>
              
              {/* Messages */}
              {dateMessages.map((message) => (
                <MessageItem
                  key={message.id}
                  message={message}
                  onLike={() => handleLikeMessage(message.id)}
                />
              ))}
            </div>
          ))}
          
          {messages.length === 0 && (
            <div className="text-center py-8">
              <p className="text-soft-brown">Nenhuma mensagem ainda</p>
              <p className="text-xs text-soft-brown mt-2">Seja o primeiro a compartilhar uma reflexão!</p>
            </div>
          )}
        </div>
      </div>

      {/* Message Input */}
      <div className="flex-shrink-0 p-4 bg-white border-t border-gray-100">
        <MessageInput
          value={newMessage}
          onChange={setNewMessage}
          onSend={handleSendMessage}
          placeholder="Compartilhe sua reflexão..."
        />
      </div>
    </div>
  )
} 
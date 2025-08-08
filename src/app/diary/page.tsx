'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  BookOpen, 
  Plus, 
  Calendar, 
  TrendingUp, 
  Award,
  Heart,
  MessageCircle,
  Star,
  ArrowLeft,
  Filter,
  Search,
  Users,
  Settings,
  Eye,
  Clock,
  X,
  Save,
  Trash2,
  Edit,
  Share,
  Download
} from 'lucide-react'
import { toast } from 'sonner'
import BottomNavigation from '@/components/navigation/BottomNavigation'
import { diary, DiaryEntry } from '@/lib/supabase'

// Dados mockados para demonstração (mantidos para fallback)
const mockEntries = [
  {
    id: '1',
    date: '2024-01-15',
    title: 'Reflexão sobre Mateus 5:13-16',
    content: 'Hoje meditei sobre ser sal da terra. Como posso dar sabor ao mundo com o amor de Cristo? A passagem me fez refletir sobre minha responsabilidade como cristão em ser luz em um mundo que muitas vezes está em trevas. Cada pequena ação de amor pode fazer uma grande diferença.',
    mood: 'peaceful',
    tags: ['evangelho', 'reflexão', 'missão'],
    group: 'Família Silva',
    likes: 3,
    comments: 2,
    fullContent: 'Hoje meditei profundamente sobre Mateus 5:13-16. A metáfora do sal e da luz é tão poderosa! Como cristãos, somos chamados a ser sal da terra - dar sabor e preservar os valores do Reino. E também luz do mundo - iluminar o caminho para outros. Isso me fez questionar: como estou sendo sal e luz na minha família, trabalho e comunidade? Cada pequena ação de amor, cada palavra de encorajamento, cada gesto de compaixão pode fazer uma diferença imensa. Que eu possa ser um instrumento do amor de Cristo todos os dias.'
  },
  {
    id: '2',
    date: '2024-01-14',
    title: 'Oração de Gratidão',
    content: 'Agradeço por mais um dia de vida e pela oportunidade de crescer espiritualmente.',
    mood: 'grateful',
    tags: ['oração', 'gratidão'],
    group: 'Grupo de Oração',
    likes: 5,
    comments: 1,
    fullContent: 'Hoje acordei com um coração cheio de gratidão. Às vezes é fácil focar no que não temos ou no que está difícil, mas hoje decidi focar nas bênçãos. Tenho saúde, família, amigos, um teto sobre minha cabeça, comida na mesa. Mas acima de tudo, tenho a graça de Deus e a certeza de que Ele me ama. Cada respiração é um presente, cada momento uma oportunidade de crescer mais próximo dEle. Que eu nunca perca a capacidade de agradecer, mesmo nos momentos difíceis.'
  }
]

const mockStats = {
  totalEntries: 24,
  currentStreak: 7,
  longestStreak: 15,
  totalGroups: 3,
  totalLikes: 45,
  totalComments: 18,
  badges: [
    { name: 'Discípulo Fiel', description: '7 dias seguidos', icon: '🏆' },
    { name: 'Pescador de Homens', description: '10 convites aceitos', icon: '🎣' },
    { name: 'Construtor de Comunidade', description: '3 grupos ativos', icon: '🏗️' }
  ]
}

const mockMoodOptions = [
  { value: 'peaceful', label: 'Paz', icon: '😌' },
  { value: 'grateful', label: 'Gratidão', icon: '🙏' },
  { value: 'challenged', label: 'Desafiado', icon: '💪' },
  { value: 'joyful', label: 'Alegria', icon: '😊' },
  { value: 'reflective', label: 'Reflexivo', icon: '🤔' }
]

const mockTagOptions = [
  'evangelho', 'oração', 'gratidão', 'crescimento', 'desafios', 
  'comunhão', 'bíblia', 'serviço', 'amor', 'missão', 'meditação'
]

export default function DiaryPage() {
  const router = useRouter()
  const [entries, setEntries] = useState<DiaryEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [showNewEntry, setShowNewEntry] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedEntry, setSelectedEntry] = useState<DiaryEntry | null>(null)
  const [showEntryModal, setShowEntryModal] = useState(false)
  const [newEntryForm, setNewEntryForm] = useState({
    title: '',
    content: '',
    mood: 'peaceful',
    tags: [] as string[],
    group: 'Pessoal'
  })
  const [saving, setSaving] = useState(false)

  // Carregar entradas do Supabase
  useEffect(() => {
    loadEntries()
  }, [])

  const loadEntries = async () => {
    try {
      setLoading(true)
      const { data, error } = await diary.getEntries('00000000-0000-0000-0000-000000000001') // UUID temporário
      
      if (error) {
        console.error('Erro ao carregar entradas:', error)
        toast.error('Erro ao carregar entradas')
        // Fallback para dados mockados
        setEntries(mockEntries as any)
      } else {
        setEntries(data || [])
      }
    } catch (error) {
      console.error('Erro ao carregar entradas:', error)
      toast.error('Erro ao carregar entradas')
      // Fallback para dados mockados
      setEntries(mockEntries as any)
    } finally {
      setLoading(false)
    }
  }

  const handleNewEntry = () => {
    setNewEntryForm({
      title: '',
      content: '',
      mood: 'peaceful',
      tags: [],
      group: 'Pessoal'
    })
    setShowNewEntry(true)
  }

  const handleSaveNewEntry = async () => {
    if (!newEntryForm.title.trim() || !newEntryForm.content.trim()) {
      toast.error('Preencha o título e o conteúdo da reflexão')
      return
    }

    setSaving(true)

    try {
      const { data, error } = await diary.createEntry({
        user_id: '00000000-0000-0000-0000-000000000001', // UUID temporário
        title: newEntryForm.title,
        content: newEntryForm.content,
        mood: newEntryForm.mood,
        tags: newEntryForm.tags,
        group: newEntryForm.group
      })

      if (error) {
        console.error('Erro ao salvar entrada:', error)
        toast.error('Erro ao salvar reflexão')
      } else {
        // Adicionar a nova entrada à lista
        setEntries(prev => [data, ...prev])
        setShowNewEntry(false)
        toast.success('Reflexão registrada com sucesso!')
        
        // Recarregar entradas para garantir sincronização
        await loadEntries()
      }
    } catch (error) {
      console.error('Erro ao salvar entrada:', error)
      toast.error('Erro ao salvar reflexão')
    } finally {
      setSaving(false)
    }
  }

  const handleHistory = () => {
    setShowHistory(true)
  }

  const handleLikeEntry = async (entryId: string) => {
    try {
      const { error } = await diary.likeEntry(entryId)
      
      if (error) {
        console.error('Erro ao curtir entrada:', error)
        toast.error('Erro ao curtir entrada')
      } else {
        // Atualizar o estado local
        setEntries(prev => prev.map(entry => 
          entry.id === entryId 
            ? { ...entry, likes: entry.likes + 1 }
            : entry
        ))
        toast.success('Entrada curtida!')
      }
    } catch (error) {
      console.error('Erro ao curtir entrada:', error)
      toast.error('Erro ao curtir entrada')
    }
  }

  const handleCommentEntry = (entryId: string) => {
    toast.info('Funcionalidade de comentários em desenvolvimento')
  }

  const handleEntryClick = (entry: DiaryEntry) => {
    setSelectedEntry(entry)
    setShowEntryModal(true)
  }

  const closeEntryModal = () => {
    setShowEntryModal(false)
    setSelectedEntry(null)
  }

  const handleTagToggle = (tag: string) => {
    setNewEntryForm(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }))
  }

  const getMoodIcon = (mood: string) => {
    switch (mood) {
      case 'peaceful': return '😌'
      case 'grateful': return '🙏'
      case 'challenged': return '💪'
      case 'joyful': return '😊'
      case 'reflective': return '🤔'
      default: return '😊'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR')
  }

  const filteredEntries = entries.filter(entry => {
    const matchesSearch = entry.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === 'all' || entry.tags.includes(filter)
    return matchesSearch && matchesFilter
  })

  const allEntries = showHistory ? entries : filteredEntries

  return (
    <div className="min-h-screen bg-gradient-to-br from-warm-beige to-cream flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-white/20 p-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => router.back()}
              className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-lg font-semibold text-deep-brown">
                {showHistory ? 'Histórico Completo' : 'Meu Diário'}
              </h1>
              <p className="text-sm text-soft-brown">
                {showHistory ? `${entries.length} entradas` : `${mockStats.totalEntries} entradas`}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="p-2 text-soft-brown hover:text-deep-brown transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-soft-brown hover:text-deep-brown transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6 pb-20">
        {!showHistory && (
          <>
            {/* Stats Overview */}
            <motion.div
              className="card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-lg font-semibold text-deep-brown mb-4">Seu Progresso</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <TrendingUp className="w-6 h-6 text-sage-600" />
                  </div>
                  <p className="text-2xl font-bold text-deep-brown">{mockStats.currentStreak}</p>
                  <p className="text-xs text-soft-brown">Dias seguidos</p>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-accent-gold/10 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Award className="w-6 h-6 text-accent-gold" />
                  </div>
                  <p className="text-2xl font-bold text-deep-brown">{mockStats.longestStreak}</p>
                  <p className="text-xs text-soft-brown">Recorde</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-soft-brown">Total de entradas</span>
                  <span className="font-semibold text-deep-brown">{mockStats.totalEntries}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-soft-brown">Curtidas recebidas</span>
                  <span className="font-semibold text-deep-brown">{mockStats.totalLikes}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-soft-brown">Comentários</span>
                  <span className="font-semibold text-deep-brown">{mockStats.totalComments}</span>
                </div>
              </div>
            </motion.div>

            {/* Badges */}
            <div>
              <h3 className="text-lg font-semibold text-deep-brown mb-4">Suas Conquistas</h3>
              <div className="grid grid-cols-3 gap-4">
                {mockStats.badges.map((badge, index) => (
                  <motion.div
                    key={badge.name}
                    className="card p-4 text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <div className="text-3xl mb-2">{badge.icon}</div>
                    <h4 className="font-semibold text-deep-brown text-sm mb-1">{badge.name}</h4>
                    <p className="text-xs text-soft-brown">{badge.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={handleNewEntry}
                  className="card p-4 text-center hover:shadow-medium transition-all"
                >
                  <Plus className="w-8 h-8 text-sage-500 mx-auto mb-2" />
                  <h3 className="font-semibold text-deep-brown">Nova Entrada</h3>
                  <p className="text-xs text-soft-brown">Registre sua reflexão</p>
                </button>

                <button 
                  onClick={handleHistory}
                  className="card p-4 text-center hover:shadow-medium transition-all"
                >
                  <Calendar className="w-8 h-8 text-sage-500 mx-auto mb-2" />
                  <h3 className="font-semibold text-deep-brown">Ver Histórico</h3>
                  <p className="text-xs text-soft-brown">Suas reflexões passadas</p>
                </button>
              </div>
            </div>
          </>
        )}

        {/* Entries List */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-deep-brown">
              {showHistory ? 'Todas as Reflexões' : 'Reflexões Recentes'}
            </h2>
            {showHistory && (
              <button
                onClick={() => setShowHistory(false)}
                className="btn-secondary"
              >
                Voltar
              </button>
            )}
          </div>
          
          {loading ? (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <BookOpen className="w-16 h-16 text-sage-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-deep-brown mb-2">
                Carregando entradas...
              </h3>
              <p className="text-soft-brown mb-6">
                Aguarde enquanto carregamos suas reflexões.
              </p>
            </motion.div>
          ) : allEntries.length === 0 ? (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <BookOpen className="w-16 h-16 text-sage-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-deep-brown mb-2">
                Nenhuma entrada encontrada
              </h3>
              <p className="text-soft-brown mb-6">
                {searchTerm ? 'Tente ajustar sua busca' : 'Comece registrando suas reflexões'}
              </p>
              <button
                onClick={handleNewEntry}
                className="btn-primary"
              >
                Primeira Entrada
              </button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {allEntries.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  className="card p-4 cursor-pointer hover:shadow-medium transition-all"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  onClick={() => handleEntryClick(entry)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{getMoodIcon(entry.mood)}</div>
                      <div>
                        <h3 className="font-semibold text-deep-brown">{entry.title}</h3>
                        <p className="text-xs text-soft-brown">{formatDate(entry.date || entry.created_at)}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs bg-sage-100 text-sage-700 px-2 py-1 rounded-full">
                        {entry.group_name}
                      </span>
                      <Eye className="w-4 h-4 text-sage-400" />
                    </div>
                  </div>

                  <p className="text-soft-brown leading-relaxed mb-4">{entry.content}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleLikeEntry(entry.id)
                        }}
                        className="flex items-center space-x-1 text-soft-brown hover:text-sage-600 transition-colors"
                      >
                        <Heart className="w-4 h-4" />
                        <span className="text-sm">{entry.likes}</span>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleCommentEntry(entry.id)
                        }}
                        className="flex items-center space-x-1 text-soft-brown hover:text-sage-600 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span className="text-sm">{entry.comments}</span>
                      </button>
                    </div>
                    
                    <div className="flex space-x-1">
                      {entry.tags.map(tag => (
                        <span key={tag} className="text-xs bg-sage-50 text-sage-700 px-2 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* New Entry Modal */}
      {showNewEntry && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            className="bg-white rounded-lg max-w-md w-full max-h-[80vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-deep-brown">Nova Reflexão</h3>
                <button
                  onClick={() => setShowNewEntry(false)}
                  className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">Título</label>
                  <input
                    type="text"
                    value={newEntryForm.title}
                    onChange={(e) => setNewEntryForm(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                    placeholder="Título da sua reflexão..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">Reflexão</label>
                  <textarea
                    value={newEntryForm.content}
                    onChange={(e) => setNewEntryForm(prev => ({ ...prev, content: e.target.value }))}
                    rows={6}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                    placeholder="Compartilhe sua reflexão, oração ou aprendizado..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-2">Humor</label>
                  <div className="grid grid-cols-5 gap-2">
                    {mockMoodOptions.map((mood) => (
                      <button
                        key={mood.value}
                        onClick={() => setNewEntryForm(prev => ({ ...prev, mood: mood.value }))}
                        className={`p-3 rounded-lg border transition-colors ${
                          newEntryForm.mood === mood.value
                            ? 'border-sage-500 bg-sage-50'
                            : 'border-gray-200 hover:border-sage-300'
                        }`}
                      >
                        <div className="text-2xl mb-1">{mood.icon}</div>
                        <p className="text-xs text-soft-brown">{mood.label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-2">Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {mockTagOptions.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => handleTagToggle(tag)}
                        className={`px-3 py-1 rounded-full text-xs transition-colors ${
                          newEntryForm.tags.includes(tag)
                            ? 'bg-sage-500 text-white'
                            : 'bg-sage-50 text-sage-700 hover:bg-sage-100'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setShowNewEntry(false)}
                    className="flex-1 btn-secondary"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleSaveNewEntry}
                    className="flex-1 btn-primary"
                    disabled={saving}
                  >
                    {saving ? 'Salvando...' : 'Salvar'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Entry Modal */}
      {showEntryModal && selectedEntry && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            className="bg-white rounded-lg max-w-md w-full max-h-[80vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{getMoodIcon(selectedEntry.mood)}</div>
                  <div>
                    <h3 className="font-semibold text-deep-brown">{selectedEntry.title}</h3>
                    <p className="text-xs text-soft-brown">{formatDate(selectedEntry.date || selectedEntry.created_at)}</p>
                  </div>
                </div>
                <button
                  onClick={closeEntryModal}
                  className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="bg-sage-50 rounded-lg p-4">
                  <h4 className="font-semibold text-deep-brown mb-2">Reflexão Completa</h4>
                  <p className="text-soft-brown leading-relaxed">{selectedEntry.fullContent || selectedEntry.content}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleLikeEntry(selectedEntry.id)}
                      className="flex items-center space-x-1 text-soft-brown hover:text-sage-600 transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                      <span className="text-sm">{selectedEntry.likes}</span>
                    </button>
                    <button
                      onClick={() => handleCommentEntry(selectedEntry.id)}
                      className="flex items-center space-x-1 text-soft-brown hover:text-sage-600 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-sm">{selectedEntry.comments}</span>
                    </button>
                  </div>
                  
                  <div className="flex space-x-1">
                    {selectedEntry.tags.map(tag => (
                      <span key={tag} className="text-xs bg-sage-50 text-sage-700 px-2 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="flex-shrink-0">
        <BottomNavigation />
      </div>
    </div>
  )
} 